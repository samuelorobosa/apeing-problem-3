import { MongoClient } from "mongodb";
import { ethers } from "ethers";


const ERC_20ABI = ""

interface WalletRecord {
  address: string;
  nativeBalance?: string;
  tokens?: { symbol: string; balance: string }[];
  updatedAt?: Date;
}

class WalletService {
  private db: any;
  private provider: ethers.JsonRpcProvider;

  constructor(mongoUrl: string, rpcUrl: string) {
    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.db = new MongoClient(mongoUrl);
  }

  async connect() {
    await this.db.connect();
  }

  async getWallet(address: string): Promise<WalletRecord | null> {
    const collection = this.db.db("trading").collection("wallets");
    return await collection.findOne({ address });
  }

  async updateWalletBalance(address: string): Promise<void> {

    const collection = this.db.db("trading").collection("wallets");
    const provider = this.provider.getProvider()


    const nativeBalance = await this.provider.getBalance(address);
    const formattedBalance = ethers.formatEther(nativeBalance);

    // TODO: Fetch token balances (ERC20) here
    const tokens: { symbol: string; balance: string }[] = [];
    for(const tokenAddr of tokens){
      const contract = new ethers.Contract(tokenAddr,ERC_20ABI, provider)
      try{
        const symbol = await contract.symbol();
        const decimals = await contract.decimals();
        const __balance = await contract.balanceOf(address);

        const balance = ethers.formatUnits(__balance, decimals)
        tokens.push({
          symbol,
          balance,
          contractAddress: tokenAddr
        })
      } catch (e){
        console.error(`Failed to fetch balance for ${tokenAddr}:`, e)
      }

    }

    await collection.updateOne(
      { address },
      {
        $set: {
          nativeBalance: formattedBalance,
          tokens,
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );

    console.log(`Updated wallet ${address} → ${formattedBalance} ETH`);
  }
}

(async () => {
  const service = new WalletService(
    "mongodb://localhost:27017",
    "https://mainnet.infura.io/v3/YOUR_KEY"
  );
  await service.connect();

  const wallet = "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";
  await service.updateWalletBalance(wallet);
})();
