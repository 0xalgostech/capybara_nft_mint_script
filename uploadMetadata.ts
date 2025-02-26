import fs from "fs";
import { config } from "./config";
import pinataSDK from "@pinata/sdk";

const main = async () => {
  const pinata = new pinataSDK({
    pinataApiKey: config.pinata_api_key,
    pinataSecretApiKey: config.pinata_secret_key,
  });
  const uris : string[] = []
  for (let index = 0; index < 10; index++) {
    const fileName = `nim${index + 1}.png`;
    const readableStreamForFile = fs.createReadStream(`./imgs/${fileName}`);
    const res = await pinata.pinFileToIPFS(readableStreamForFile, {
      pinataMetadata: {
        name: fileName,
      },
    });

    const resMeta = await pinata.pinJSONToIPFS({
        name: `Capybara #${index +1}`,
        symbol: "CCC",
        image: `${config.pinataUrl}${res.IpfsHash}`
    })
    console.log(`${config.pinataUrl}${resMeta.IpfsHash}`)
    uris.push(`${config.pinataUrl}${resMeta.IpfsHash}`)
  }
  const filePath = 'uris.json';
  const jsonString = JSON.stringify(uris)
  fs.writeFileSync(filePath, jsonString)
};

main();
