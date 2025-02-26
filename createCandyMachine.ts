import { PublicKey } from "@solana/web3.js";
import { COLLECTION_MINT, signer, umi } from "./config";
import { TokenStandard } from "@metaplex-foundation/mpl-token-metadata";
import {
  createSignerFromKeypair,
  generatedSignerIdentity,
  generateSigner,
  percentAmount,
  publicKey,
  signerIdentity,
  some,
} from "@metaplex-foundation/umi";
import base58 from "bs58";
import { create } from "@metaplex-foundation/mpl-candy-machine";



const candyMachine = generateSigner(umi);
const main = async () => {
  const result = await (
    await create(umi, {
      candyMachine: candyMachine,
      collectionMint: publicKey(COLLECTION_MINT.toBase58()),
      collectionUpdateAuthority: signer,
      itemsAvailable: 10,
      tokenStandard: TokenStandard.NonFungible,
      sellerFeeBasisPoints: percentAmount(5, 2),
      symbol: "CCC",
      maxEditionSupply: 0,
      isMutable: true,
      creators: [
        { address: signer.publicKey, percentageShare: 100, verified: true },
      ],
      configLineSettings: some({
        prefixName: "Capybara NFT #$ID+1$",
        nameLength: 0,
        prefixUri: "https://gateway.pinata.cloud/ipfs/",
        uriLength: 46,
        isSequential: false,
      }),
    })
  ).sendAndConfirm(umi);
  console.log("tx", base58.encode(result.signature));

};

main();
