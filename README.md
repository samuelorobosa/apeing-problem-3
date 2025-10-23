### Objective

Build or extend a **TypeScript backend module** that:

1. Connects to the blockchain (via Web3 provider)
2. Fetches wallet balances or transaction data
3. Stores or updates it in a **MongoDB collection**
4. Follows **clean architecture & OOP** principles

The problem tests:

* Web3 API familiarity (ethers.js or web3.js)
* MongoDB schema design & CRUD
* Clean, maintainable TypeScript code
* Understanding async data flow and error handling

---

### Problem Statement

We have a small backend service that tracks user wallets and their token balances.
Currently, it can:

* Save a wallet address in MongoDB
* Fetch ETH/SOL balance from the blockchain

But it **doesn’t yet support token balances or caching**.

Your task:

1. Extend the system to store **both native and token balances** for a wallet.
2. Add an endpoint (or function) that:

   * Reads a wallet from MongoDB
   * Fetches its balances (using Web3 RPC)
   * Updates MongoDB with the new balance
3. Keep the design modular and clean (no hardcoded logic).
