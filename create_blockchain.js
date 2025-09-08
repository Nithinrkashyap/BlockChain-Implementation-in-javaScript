//* Each block has index,timestamp,data,previoushash
//^ data means what ever the transaction has taken place will be stored in block
//! index is position of the block were it sits in the chain


//& block1<-block2<-block3 or block1->block2->block3
//~ block1: index=1,hash=1z8f,prevhash=0000
//~ block2: index=2,hash=6bq1,prevhash=1z8f
//~ block3: index=3,hash=3H4Q,prevhash=6bq1


const SHA256 = require("crypto-js/sha256");

class Block {

    //? when we are creating a 1st block prevhash=0000

    //^ constructor it is used to initialize the members of class
    constructor(index, timestamp, data, previousHash) {
        this.index = index;
        this.timestamp = timestamp;



        //^ data is json object tells us about the sender and recever info transaction
        // const data = {
        //     sender: "Alice",
        //     recipient: "Bob",
        //     amount: 10
        // };
        this.data = data;
        this.previousHash = previousHash;
        //! in a block hash is also a member we can't pass inside a constructor we want to calculate it separately
        this.hash = this.calculateHash();


    }

    //^ method
    calculateHash() {
        return SHA256(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data)).toString();



    }


}


//* 1st block in a blockchain is called genisis block

//^ genisis block contains index=0,hash=1z8f,prevhash=0000

class BlockChain {

    //* create a chain of blocks we require an array(list)

    constructor() {
        this.chain = [this.CreateGenisisBlock()];

    }

    //& make this class private because for the users they should not access
    CreateGenisisBlock() {

        //! new Block(0, "03/09/2024", "Genis block", "000") create new instance of block
        return new Block(0, "03/09/2024", "Genisis block", "000");

    }


    //* i want to add another block (1,"07/10/2024","{sender:"NRK1",receiver:"NRK2",amount:10}

    addBlock(newBlock) {

        newBlock.previousHash = this.chain[this.chain.length - 1].hash;
        this.chain.push(newBlock);


    }




}



var NithinBitcoin = new BlockChain();

NithinBitcoin.addBlock(new Block(1, "07/10/2024", { sender: "NRK1", receiver: "NRK2", amount: 10 }));
NithinBitcoin.addBlock(new Block(2, "30/9/2024", { sender: "NRK1", receiver: "NRK3", amount: 30 }));


// console.log("NithinBitcoin IS:", NithinBitcoin);

// console.log(NithinBitcoin.chain[1].data);
console.log("NithinBitcoin is :", JSON.stringify(NithinBitcoin, null, 4));


console.log(NithinBitcoin);