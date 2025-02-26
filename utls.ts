import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import {
  Metaplex,
  keypairIdentity,
  toMetaplexFile,
  toBigNumber,
  CreateCandyMachineInput,
  DefaultCandyGuardSettings,
  CandyMachineItem,
  toDateTime,
  sol,
  TransactionBuilder,
  CreateCandyMachineBuilderContext,
} from "@metaplex-foundation/js";
import { config } from "./config";

const connection = new Connection(config.rpc_devnet);
const METAPLEX = Metaplex.make(connection).use(keypairIdentity(config.creator));
const NFT_METADATA =
  "https://gateway.pinata.cloud/ipfs/QmYeXigqf2uaBYr4UuVPBXK9ibEzJ9GmyR7uHEzGot61mE";
const COLLECTION_NFT_MINT = "H27Vw9kzf5ep8tKz5HB5gTKiWVZa55pUcS7Rog7xnw3u";
const CANDY_MACHINE_ID = "7voA1gTApWLGTLv8MthpqyYGyLPKNCV3Nv5iwqUxPZPD";

export async function createCollectionNft() {
  const { nft: collectionNft } = await METAPLEX.nfts().create({
    name: "Cosmic Capybara Collection",
    uri: NFT_METADATA,
    sellerFeeBasisPoints: 0,
    isCollection: true,
    updateAuthority: config.creator,
  });

  console.log(
    `✅ - Minted Collection NFT: ${collectionNft.address.toString()}`
  );
  console.log(
    `     https://explorer.solana.com/address/${collectionNft.address.toString()}?cluster=devnet`
  );
}

export async function generateCandyMachine() {
  const candyMachineSettings: CreateCandyMachineInput<DefaultCandyGuardSettings> =
    {
      itemsAvailable: toBigNumber(30),
      sellerFeeBasisPoints: 500,
      symbol: "CCC",
      maxEditionSupply: toBigNumber(0),
      isMutable: true,
      creators: [{ address: config.creator.publicKey, share: 100 }],
      collection: {
        address: new PublicKey(COLLECTION_NFT_MINT),
        updateAuthority: config.creator,
      },
    };

  const { candyMachine } = await METAPLEX.candyMachines().create(
    candyMachineSettings
  );
  console.log(`✅ - Created Candy Machine: ${candyMachine.address.toString()}`);
  console.log(
    `     https://explorer.solana.com/address/${candyMachine.address.toString()}?cluster=devnet`
  );
}

export async function deleteCandyMachine() {
  const candyMachine = await METAPLEX.candyMachines().findByAddress({
    address: new PublicKey(CANDY_MACHINE_ID),
  });
  await METAPLEX.candyMachines().delete({ candyMachine: candyMachine.address });
}
export async function updateCandyMachine() {
  const candyMachine = await METAPLEX.candyMachines().findByAddress({
    address: new PublicKey(CANDY_MACHINE_ID),
  });

  const { response } = await METAPLEX.candyMachines().update({
    candyMachine,
    guards: {
      startDate: { date: toDateTime("2024-10-17T16:00:00Z") },
      mintLimit: {
        id: 1,
        limit: 2,
      },
      solPayment: {
        amount: sol(0.1),
        destination: METAPLEX.identity().publicKey,
      },
    },
  });

  console.log(`✅ - Updated Candy Machine: ${CANDY_MACHINE_ID}`);
  console.log(
    `     https://explorer.solana.com/tx/${response.signature}?cluster=devnet`
  );
}

export async function addItems() {
  const candyMachine = await METAPLEX.candyMachines().findByAddress({
    address: new PublicKey(CANDY_MACHINE_ID),
  });
  const items = [];
  for (let i = 0; i < 5; i++) {
    // Add 3 NFTs (the size of our collection)
    items.push({
      name: `Capybara NFT # ${i + 1}`,
      uri: NFT_METADATA,
    });
  }
  const { response } = await METAPLEX.candyMachines().insertItems(
    {
      candyMachine,
      items: items,
    },
    { commitment: "finalized" }
  );

  console.log(`✅ - Items added to Candy Machine: ${CANDY_MACHINE_ID}`);
  console.log(
    `     https://explorer.solana.com/tx/${response.signature}?cluster=devnet`
  );
}


export async function mintNft() {
  const candyMachine = await METAPLEX
      .candyMachines()
      .findByAddress({ address: new PublicKey(CANDY_MACHINE_ID) }); 
  let { nft, response } = await METAPLEX.candyMachines().mint({
      candyMachine,
      collectionUpdateAuthority: config.creator.publicKey,
      },{commitment:'finalized'})

  console.log(`✅ - Minted NFT: ${nft.address.toString()}`);
  console.log(`     https://explorer.solana.com/address/${nft.address.toString()}?cluster=devnet`);
  console.log(`     https://explorer.solana.com/tx/${response.signature}?cluster=devnet`);
}