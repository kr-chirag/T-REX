import '@xyrusworx/hardhat-solidity-json';
import '@nomicfoundation/hardhat-toolbox';
import { HardhatUserConfig } from 'hardhat/config';
import '@openzeppelin/hardhat-upgrades';
import 'solidity-coverage';
import '@nomiclabs/hardhat-solhint';
import '@primitivefi/hardhat-dodoc';
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const localhostAccounts = [
  "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
  "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d",
  "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a"
];

const generalAccounts = [
  process.env.PVT_KEY ?? "",
  process.env.PVT_KEY1 ?? process.env.PVT_KEY ?? "",
  process.env.PVT_KEY2 ?? process.env.PVT_KEY ?? ""
];

const config: HardhatUserConfig = {
  solidity: {
    version: '0.8.17',
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545/",
      accounts: localhostAccounts
    },
    sepolia: {
      url: `https://sepolia.infura.io/v3/${process.env.INFURA_KEY}`,
      accounts: generalAccounts,
    },
    worldSepolia: {
      url: "https://worldchain-sepolia.g.alchemy.com/public",
      accounts: generalAccounts,
    },
    opSepolia: {
      url: "https://opt-sepolia.g.alchemy.com/v2/9d4KdJMp7Z-R9H0VENRIbHLxD-HJ__q5",
      accounts: generalAccounts,
    }
  },
  gasReporter: {
    enabled: true,
  },
  dodoc: {
    runOnCompile: false,
    debugMode: true,
    outputDir: "./docgen",
    freshOutput: true,
  },
};

export default config;
