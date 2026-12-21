import { HardhatUserConfig } from "hardhat/config";
// the plugins hardhat-toolbox v2 bundled, with hardhat-verify in place of the deprecated hardhat-etherscan
import "@nomicfoundation/hardhat-chai-matchers";
import "@nomiclabs/hardhat-ethers";
import "@nomicfoundation/hardhat-verify";
import "@typechain/hardhat";
import "hardhat-gas-reporter";
import "solidity-coverage";
import "@nomicfoundation/hardhat-foundry";
import dotenv from "dotenv";
dotenv.config();
// when changing optimizer settings, make sure to also change settings in foundry.toml
const solidityProfiles = {
  default: {
    version: "0.8.16",
    settings: {
      optimizer: {
        enabled: true,
        runs: 10000
      },
    }
  },
  sec_council_mgmt: {
    version: "0.8.16",
    settings: {
      optimizer: {
        enabled: true,
        runs: 750
      },
    }
  }
}

const solidity = solidityProfiles[process.env.FOUNDRY_PROFILE || "default"] || solidityProfiles.default
console.log("Compiling with soldity profile:", solidity);


const config: HardhatUserConfig = {
  solidity,
  paths: {
    sources: "./src",
    tests: "./test-ts",
    cache: "./cache_hardhat",
  },
  // hardhat-toolbox's defaults
  gasReporter: {
    enabled: process.env.REPORT_GAS ? true : false,
    currency: "USD",
  },
};

export default config;
