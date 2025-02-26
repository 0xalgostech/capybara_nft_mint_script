import { Keypair } from "@solana/web3.js";
import base58 from "bs58";
import * as dotenv from "dotenv";

dotenv.config();

export const config = {
  rpc_devnet: process.env.SOLANA_RPC!,
  creator: Keypair.fromSecretKey(base58.decode(process.env.OWNER!)),
  pinana_api_key: process.env.PINATA_API_KEY!,
  pinana_secret_key: process.env.PINATA_SECRET_KEY!,
  solscanApi:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjcmVhdGVkQXQiOjE3Mzg1OTU2MDk1MTksImVtYWlsIjoiaHBsYXA0OEBnbWFpbC5jb20iLCJhY3Rpb24iOiJ0b2tlbi1hcGkiLCJhcGlWZXJzaW9uIjoidjIiLCJpYXQiOjE3Mzg1OTU2MDl9.nywuv8olCMNj6OgXZUD5CUrnWl4loVwMqggfOL8gw8k",
};
