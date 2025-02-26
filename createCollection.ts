import {
  createNft,
  mplTokenMetadata,
  TokenStandard,
} from "@metaplex-foundation/mpl-token-metadata";
import {
  create,
  mplCandyMachine,
} from "@metaplex-foundation/mpl-candy-machine";
import {
  createSignerFromKeypair,
  generateSigner,
  percentAmount,
  signerIdentity,
  some,
} from "@metaplex-foundation/umi";
import base58 from "bs58";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { config } from "./config";
import { PublicKey } from "@solana/web3.js";

const umi = createUmi(config.rpc_devnet)
  .use(mplTokenMetadata())
  .use(mplCandyMachine());
const signer = createSignerFromKeypair(
  umi,
  umi.eddsa.createKeypairFromSecretKey(config.creator.secretKey)
);
umi.use(signerIdentity(signer));

const COLLECTION_MINT = new PublicKey(
  "Adi1UhKNYAEtTRWmTQ9q65EgJcfecGUhBnVE3armLRy8"
);
const candyMachineSettings = {
  collectionMint: COLLECTION_MINT,
  collectionUpdateAuthority: signer.publicKey,
  itemsAvailable: 10,
  tokenStandard: TokenStandard.NonFungible,
  sellerFeeBasisPoints: percentAmount(5, 2),
  symbol: "CCC",
  maxEditionSupply: 0,
  isMutable: true,
  creators: [
    { address: signer.publicKey, percentageShare: 50, verified: false },
  ],
  configLineSettings: some({
    prefixName: "Capybara NFT #$ID+1$",
    nameLength: 0,
    prefixUri: "https://gateway.pinata.cloud/ipfs/",
    uriLength: 46,
    isSequential: false,
  }),
};

const collectionMetadata =
  "https://gateway.pinata.cloud/ipfs/QmbaugRvUiK2DgLAbFa4ukSiggAd9JinBaXNnaRDqa313x";
const main = async () => {
  const collectionMint = generateSigner(umi);
  const result = await createNft(umi, {
    mint: collectionMint,
    authority: signer,
    name: "Capybara Collection",
    uri: collectionMetadata,
    sellerFeeBasisPoints: percentAmount(5, 2), // 9.99%
    isCollection: true,
  }).sendAndConfirm(umi);
  console.log("tx", base58.encode(result.signature));
};

main();
