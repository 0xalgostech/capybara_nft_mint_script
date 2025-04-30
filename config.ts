import { mplCandyMachine } from "@metaplex-foundation/mpl-candy-machine";
import { mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
import {
  createSignerFromKeypair,
  signerIdentity,
} from "@metaplex-foundation/umi";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { Keypair, PublicKey } from "@solana/web3.js";
import base58 from "bs58";
import * as dotenv from "dotenv";

dotenv.config();
export const config = {
  rpc_devnet: process.env.SOLANA_RPC!,
  creator: Keypair.fromSecretKey(base58.decode(process.env.OWNER!)),
  pinata_api_key: process.env.PINATA_API_KEY!,
  pinata_secret_key: process.env.PINATA_SECRET_KEY!,
  solscanApi:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjcmVhdGVkQXQiOjE3Mzg1OTU2MDk1MTksImVtYWlsIjoiaHBsYXA0OEBnbWFpbC5jb20iLCJhY3Rpb24iOiJ0b2tlbi1hcGkiLCJhcGlWZXJzaW9uIjoidjIiLCJpYXQiOjE3Mzg1OTU2MDl9.nywuv8olCMNj6OgXZUD5CUrnWl4loVwMqggfOL8gw8k",
  pinataUrl: "",
};

export const umi = createUmi(config.rpc_devnet)
  .use(mplTokenMetadata())
  .use(mplCandyMachine());
export const signer = createSignerFromKeypair(
  umi,
  umi.eddsa.createKeypairFromSecretKey(config.creator.secretKey)
);
umi.use(signerIdentity(signer));

export const COLLECTION_MINT = new PublicKey(
  "Adi1UhKNYAEtTRWmTQ9q65EgJcfecGUhBnVE3armLRy8"
);

export const CANDY_MACHINE = new PublicKey(
  "ANELDTsXGQip5b8dLJXTEGXYFmqoTmLxBf2N29JzK2N1"
);

export const URIS = [
  "QmRZsJuoKAoJGnvWbkZ1HxWmb3qUhw1weJgaKiMra2Msty",
  "Qmeno1QqxUaSET5gUxPkxH1JhJeGcBzAeGbj19iBCGzwZR",
  "QmcAYu46XEnfqwjunLgCjvXJVsdGNnDwoRfjNHXbjCYZj2",
  "QmbyEAt2qjeQBnZZ9gk9RXMQZMtx27nUc4ep7Wze3raNW1",
  "QmQXZ8yXadSpixd7nn6h3wNTrkRYm5gqaXFxr8AonCaXfj",
  "QmebqTpSsC2z2cDJmKUMS579YCXXXeDfwhj3L8hnLfWSWW",
  "QmYA62W8M1o3QVinUqJf1ND22v2AWsg6VFr2P373rFPD3s",
  "QmaYiKSYoNsVn6MmHGGSBDLhcWjwpFMjULzoAfohDnFbDF",
  "QmbMjKi2BnXbd3wMmjqdBrM4J9hvgHf4eobk78FqH4TM5A",
  "QmThgGTCtcdkzYN5YBaD6bFRLQkUuSuFfvPLYKXcicoEEt",
];

export async function sleep(ms: number) {
  console.log(new Date().toLocaleString(), "sleepTime", ms);
  return new Promise((resolve) => setTimeout(resolve, ms));
}
