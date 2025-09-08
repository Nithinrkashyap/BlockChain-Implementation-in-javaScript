# Simple Blockchain Implementation in JavaScript

A basic implementation of a blockchain in JavaScript that demonstrates the core concepts of blockchain technology including block creation, hashing, and chain validation.

## Features

- Create a genesis block (the first block in the chain)
- Add new blocks to the blockchain
- Each block contains:
  - Index
  - Timestamp
  - Transaction data (sender, receiver, amount)
  - Previous block's hash
  - Current block's hash (calculated using SHA-256)
- Simple chain validation

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone this repository

   ```bash
   git clone <repository-url>
   cd block_chain
   ```

2. Install dependencies
   ```bash
   npm install crypto-js
   ```

## Usage

1. Run the blockchain implementation:

   ```bash
   node create_blockchain.js
   ```

2. The script will:
   - Create a new blockchain instance
   - Add a genesis block
   - Add two sample transaction blocks
   - Display the complete blockchain in JSON format

## Example Output

```json
{
  "chain": [
    {
      "index": 0,
      "timestamp": "03/09/2024",
      "data": "Genesis block",
      "previousHash": "000",
      "hash": "a3f4..."
    },
    {
      "index": 1,
      "timestamp": "07/10/2024",
      "data": {
        "sender": "NRK1",
        "receiver": "NRK2",
        "amount": 10
      },
      "previousHash": "a3f4...",
      "hash": "b5c6..."
    }
  ]
}
```

## How It Works

1. **Block Structure**:

   - Each block contains an index, timestamp, data, previous hash, and its own hash.
   - The hash is calculated using SHA-256 based on the block's data.

2. **Blockchain Initialization**:

   - The blockchain starts with a genesis block (index 0).
   - Each new block is linked to the previous one through the previous hash.

3. **Adding Blocks**:
   - New blocks are added to the chain.
   - Each new block's previous hash is set to the hash of the last block in the chain.

## Author

**Nithin R Kashyap**

## Acknowledgments

- This implementation is for educational purposes to understand how blockchains work.
