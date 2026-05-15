import { Contract, Networks, TransactionBuilder, BASE_FEE } from "@stellar/stellar-sdk";

export interface SplitParams {
  contractId: string;
  token: string;
  recipients: string[];
  amount: bigint;
  sourceKeypair: { publicKey(): string; secret(): string };
  networkPassphrase?: string;
  rpcUrl?: string;
}

export class WaveSplitClient {
  private contractId: string;
  private networkPassphrase: string;
  private rpcUrl: string;

  constructor(contractId: string, opts: { networkPassphrase?: string; rpcUrl?: string } = {}) {
    this.contractId = contractId;
    this.networkPassphrase = opts.networkPassphrase ?? Networks.TESTNET;
    this.rpcUrl = opts.rpcUrl ?? "https://soroban-testnet.stellar.org";
  }

  /** Returns the contract instance (caller handles submission). */
  contract(): Contract {
    return new Contract(this.contractId);
  }

  networkPassphraseValue(): string {
    return this.networkPassphrase;
  }

  rpcUrlValue(): string {
    return this.rpcUrl;
  }
}

export { Networks, TransactionBuilder, BASE_FEE };
