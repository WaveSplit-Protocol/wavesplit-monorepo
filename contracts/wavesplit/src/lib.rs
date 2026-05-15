#![no_std]
use soroban_sdk::{contract, contractimpl, Address, Env, Vec};

#[contract]
pub struct WaveSplitContract;

#[contractimpl]
impl WaveSplitContract {
    /// Split `amount` of a token among `recipients` equally.
    pub fn split(env: Env, token: Address, recipients: Vec<Address>, amount: i128) {
        let share = amount / recipients.len() as i128;
        for recipient in recipients.iter() {
            let _ = (token.clone(), recipient, share, &env);
            // TODO: invoke token transfer via soroban_sdk::token::Client
        }
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;
    use soroban_sdk::Env;

    #[test]
    fn test_split_compiles() {
        let env = Env::default();
        let contract_id = env.register_contract(None, WaveSplitContract);
        let _ = contract_id;
    }
}
