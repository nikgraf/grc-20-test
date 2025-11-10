
import { Graph } from "@graphprotocol/grc-20";

async function processIpfsHash(ipfs_string: string): Promise<any[]> {
    const hash = ipfs_string.replace(/^ipfs:\/\//, "");
    
    const { id, ops } = await Graph.createImage({
        url: `https://gateway.lighthouse.storage/ipfs/${hash}`,
        network: "TESTNET"
    });
    return ops;
}

const image_string = "ipfs://bafkreidjbamkrtyu64upfvzcjbcieufchgxxdzhl4g4rsil367ytv2jvxe";

console.log(await processIpfsHash(image_string))