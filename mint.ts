import {
  addConfigLines,
  fetchCandyMachine,
  mintFromCandyMachine,
  mintFromCandyMachineV2,
  mintV2,
} from "@metaplex-foundation/mpl-candy-machine";
import { CANDY_MACHINE, COLLECTION_MINT, signer, umi, URIS } from "./config";
import {
  generateSigner,
  publicKey,
  transactionBuilder,
} from "@metaplex-foundation/umi";
import base58 from "bs58";
import {
  createMintWithAssociatedToken,
  setComputeUnitLimit,
} from "@metaplex-foundation/mpl-toolbox";
import {
  fetchCollection,
  fetchCollectionV1,
} from "@metaplex-foundation/mpl-core";

const main = async () => {
  const candyMachine = await fetchCandyMachine(
    umi,
    publicKey(CANDY_MACHINE.toBase58())
  );
  for (let index = 0; index < URIS.length; index++) {
    const nftMint = generateSigner(umi);
    const nftOwner = signer.publicKey;

    const result = await transactionBuilder()
      .add(setComputeUnitLimit(umi, { units: 800_000 }))
      .add(
        createMintWithAssociatedToken(umi, { mint: nftMint, owner: nftOwner })
      )
      .add(
        mintV2(umi, {
          candyMachine: candyMachine.publicKey,
          nftMint,
          collectionMint: publicKey(COLLECTION_MINT.toBase58()),
          collectionUpdateAuthority: signer.publicKey,
        })
      )
      .sendAndConfirm(umi);

    console.log(index, "tx", base58.encode(result.signature));
  }
};

main();
