import { Graph } from "@graphprotocol/grc-20";

async function processIpfsHash(ipfs_string) {
  const hash = ipfs_string.replace(/^ipfs:\/\//, "");

  console.log(`https://gateway.lighthouse.storage/ipfs/${hash}`);

  const image = await Graph.createImage({
    url: `https://gateway.lighthouse.storage/ipfs/${hash}`,
    network: 'TESTNET',
  });
  return image;
}

const image_string =
  "ipfs://bafkreidjbamkrtyu64upfvzcjbcieufchgxxdzhl4g4rsil367ytv2jvxe";

console.log("Start");
const result = await processIpfsHash(image_string);
console.log("Result");
console.log(result);
console.log("End");
