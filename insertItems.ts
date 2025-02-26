import {
  addConfigLines,
  fetchCandyMachine,
} from "@metaplex-foundation/mpl-candy-machine";
import { CANDY_MACHINE, umi, URIS } from "./config";
import { publicKey } from "@metaplex-foundation/umi";
import base58 from "bs58";

const main = async () => {
  const candyMachine = await fetchCandyMachine(
    umi,
    publicKey(CANDY_MACHINE.toBase58())
  );
  const items = [];
  for (let index = 0; index < URIS.length; index++) {
    items.push({
      name: `${index + 1}`,
      uri: URIS[index],
    });
  }
  const result = await addConfigLines(umi, {
    candyMachine: candyMachine.publicKey,
    index: candyMachine.itemsLoaded,
    configLines: items,
  }).sendAndConfirm(umi);

  console.log("tx", base58.encode(result.signature));
};

main()