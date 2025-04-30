import {
  mintToCollectionV1,
  createTree,
  findLeafAssetIdPda,
  mplBubblegum,
  parseLeafFromMintV1Transaction,
} from "@metaplex-foundation/mpl-bubblegum";
import {
  createNft,
  mplTokenMetadata,
} from "@metaplex-foundation/mpl-token-metadata";
import {
  createGenericFile,
  generateSigner,
  keypairIdentity,
  percentAmount,
  publicKey,
} from "@metaplex-foundation/umi";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys";
import fs from "fs";
import { umi as importedUmi, sleep } from "./config";
// Create the wrapper function
const createCnft = async () => {
  //
  // ** Set Up Umi **
  //

  // In this instance we are using a locally stored wallet. This can be replaced
  // with the code from 'generating a new wallet' if need be but make sure you
  // airdrop/send at least 7.7 SOL to the new wallet.
  const umi = importedUmi.use(mplBubblegum()).use(
    irysUploader({
      // mainnet address: "https://node1.irys.xyz"
      // devnet address: "https://devnet.irys.xyz"
      address: "https://devnet.irys.xyz",
    })
  );

  //
  // ** Create a Merkle Tree **
  //

  const merkleTree = generateSigner(umi);

  console.log(
    "Merkle Tree Public Key:",
    merkleTree.publicKey,
    "\nStore this address as you will need it later."
  );

  //   Create a tree with the following parameters.
  //   This tree will cost approximately 7.7 SOL to create with a maximum
  //   capacity of 1,000,000 leaves/nfts. You may have to airdrop some SOL
  //   to the umi identity account before running this script.

  console.log("Creating Merkle Tree...");
  const createTreeTx = await createTree(umi, {
    merkleTree,
    maxDepth: 14,
    maxBufferSize: 64,
    canopyDepth: 8,
  });

  await createTreeTx.sendAndConfirm(umi);

  //
  // ** Create Token Metadata Collection NFT (Optional) **
  //

  //
  // If you wish to mint a NFT to a collection you must first create a collection NFT.
  // This step is optional and you can skip it if you do not wish to mint a NFT to a collection
  // or have previously created a collection NFT.
  //

  const collectionSigner = generateSigner(umi);
  console.log("collection mint", collectionSigner.publicKey.toString());

  console.log("Creating Collection NFT...");
  await createNft(umi, {
    mint: collectionSigner,
    name: "MyCNft",
    uri: "https://gateway.pinata.cloud/ipfs/QmS5ZVUT6Ske4gNRMwLv8SjcMqtTJoczVxm27ZspDF9NUZ",
    isCollection: true,
    sellerFeeBasisPoints: percentAmount(0),
  }).sendAndConfirm(umi);

  //
  //   ** Upload Image and Metadata used for the NFT (Optional) **
  //

  //   If you already have an image and metadata file uploaded, you can skip this step
  //   and use the uri of the uploaded files in the mintV1 call.

  // The owner of the cNFT being minted.
  const newOwner = publicKey("GzvEjmsQJZ6AoYhRy6fUSdG3JdTpTp7pL6zBHtMkYqQq");

  console.log("Minting Compressed NFT to Merkle Tree...");
  for (let index = 0; index < 50; index++) {
    try {
        
        const { signature } = await mintToCollectionV1(umi, {
            leafOwner: newOwner,
            merkleTree: merkleTree.publicKey,
            collectionMint: collectionSigner.publicKey,
            metadata: {
                name: `cNFT #${index}`,
                uri: `https://info.cosmiccapybaras.com/json/${index}.json`, // Either use `nftMetadataUri` or a previously uploaded uri.
                sellerFeeBasisPoints: 500, // 5%
                collection: { key: collectionSigner.publicKey, verified: false },
                creators: [
                    {
                        address: umi.identity.publicKey,
                        verified: true,
                        share: 100,
                    },
                ],
            },
        }).sendAndConfirm(umi, { send: { commitment: "finalized" } });
        
        //
        // ** Fetching Asset **
        //
        
        //
        // Here we find the asset ID of the compressed NFT using the leaf index of the mint transaction
        // and then log the asset information.
        //
        
        console.log("Finding Asset ID...");
        const leaf = await parseLeafFromMintV1Transaction(umi, signature);
        const assetId = findLeafAssetIdPda(umi, {
            merkleTree: merkleTree.publicKey,
            leafIndex: leaf.nonce,
        });
        
        console.log("Compressed NFT Asset ID:", assetId.toString());
        
        // Fetch the asset using umi rpc with DAS.
        const asset = await umi.rpc.getAsset(assetId[0]);
        
        console.log({ asset });
        await sleep(1000);
    } catch (error) {
        
    }
  }
};

// run the wrapper function
createCnft();
