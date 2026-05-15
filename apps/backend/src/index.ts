import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// POST /split — accepts { contractId, token, recipients, amount }
// Returns the unsigned XDR for the caller to sign and submit.
app.post("/split", async (req, res) => {
  try {
    const { contractId, token, recipients, amount } = req.body as {
      contractId: string;
      token: string;
      recipients: string[];
      amount: string;
    };

    if (!contractId || !token || !Array.isArray(recipients) || !amount) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const { WaveSplitClient } = await import("@wavesplit/sdk");
    const client = new WaveSplitClient(contractId);

    res.json({
      contractId,
      token,
      recipients,
      amount,
      rpcUrl: client.rpcUrlValue(),
      networkPassphrase: client.networkPassphraseValue(),
    });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => console.log(`backend listening on :${PORT}`));
