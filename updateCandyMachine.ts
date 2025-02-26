import {
  createNft,
  mplTokenMetadata,
  TokenStandard,
} from "@metaplex-foundation/mpl-token-metadata";
import {
  create,
  fetchCandyMachine,
  mplCandyMachine,
  updateCandyMachine,
} from "@metaplex-foundation/mpl-candy-machine";
import {
  createSignerFromKeypair,
  generateSigner,
  percentAmount,
  publicKey,
  signerIdentity,
  some,
} from "@metaplex-foundation/umi";
import base58 from "bs58";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { CANDY_MACHINE, config, signer, umi } from "./config";
import { PublicKey } from "@solana/web3.js";

const main = async () => {
  const candyMachine = await fetchCandyMachine(
    umi,
    publicKey(CANDY_MACHINE.toBase58())
  );

  const result = await updateCandyMachine(umi, {
    candyMachine: candyMachine.publicKey,
    data: {
      ...candyMachine.data,
      symbol: 'CCC',
      sellerFeeBasisPoints: percentAmount(5, 2),
      creators: [{ address: signer.publicKey, verified: true, percentageShare: 100 }],
    },
  }).sendAndConfirm(umi)
  console.log("tx", base58.encode(result.signature));
};

main();
