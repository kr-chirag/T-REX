import { ethers } from "hardhat";
import AddressBook from "../utils/AddressBook";
import { ImplementationAuthority__factory, TREXImplementationAuthority__factory } from '../typechain-types'

async function main() {
  const [deployer] = await ethers.getSigners();
  const zeroAddress = "0x" + "00".repeat(20);

  const TrustedIssuersRegistry = await ethers.deployContract("TrustedIssuersRegistry");
  console.log(`\nDeploying TrustedIssuersRegistry implementation at ${TrustedIssuersRegistry.address} ... (tx hash: ${TrustedIssuersRegistry.deployTransaction.hash} )`);
  await TrustedIssuersRegistry.deployed();
  AddressBook.set("TIR", TrustedIssuersRegistry.address)
  console.log(`Deployed TrustedIssuersRegistry implementation at ${TrustedIssuersRegistry.address} (tx hash: ${TrustedIssuersRegistry.deployTransaction.hash} )`);


  const ClaimTopicsRegistry = await ethers.deployContract("ClaimTopicsRegistry");
  console.log(`\nDeploying ClaimTopicsRegistry implementation at ${ClaimTopicsRegistry.address} ... (tx hash: ${ClaimTopicsRegistry.deployTransaction.hash} )`);
  await ClaimTopicsRegistry.deployed();
  AddressBook.set("CTR", ClaimTopicsRegistry.address)
  console.log(`Deployed ClaimTopicsRegistry implementation at ${ClaimTopicsRegistry.address} (tx hash: ${ClaimTopicsRegistry.deployTransaction.hash} )`);


  const IdentityRegistry = await ethers.deployContract("IdentityRegistry");
  console.log(`\nDeploying IdentityRegistry implementation at ${IdentityRegistry.address} ... (tx hash: ${IdentityRegistry.deployTransaction.hash} )`);
  await IdentityRegistry.deployed();
  AddressBook.set("IR", IdentityRegistry.address)
  console.log(`Deployed IdentityRegistry implementation at ${IdentityRegistry.address} (tx hash: ${IdentityRegistry.deployTransaction.hash} )`);


  const IdentityRegistryStorage = await ethers.deployContract("IdentityRegistryStorage");
  console.log(`\nDeploying IdentityRegistryStorage implementation at ${IdentityRegistryStorage.address} ... (tx hash: ${IdentityRegistryStorage.deployTransaction.hash} )`);
  await IdentityRegistryStorage.deployed();
  AddressBook.set("IRS", IdentityRegistryStorage.address)
  console.log(`Deployed IdentityRegistryStorage implementation at ${IdentityRegistryStorage.address} (tx hash: ${IdentityRegistryStorage.deployTransaction.hash} )`);


  const ModularCompliance = await ethers.deployContract("ModularCompliance");
  console.log(`\nDeploying ModularCompliance implementation at ${ModularCompliance.address} ... (tx hash: ${ModularCompliance.deployTransaction.hash} )`);
  await ModularCompliance.deployed();
  AddressBook.set("Compliance", ModularCompliance.address)
  console.log(`Deployed ModularCompliance implementation at ${ModularCompliance.address} (tx hash: ${ModularCompliance.deployTransaction.hash} )`);


  const Token = await ethers.deployContract("Token");
  console.log(`\nDeploying Token implementation at ${Token.address} ... (tx hash: ${Token.deployTransaction.hash} )`);
  await Token.deployed();
  AddressBook.set("Token", Token.address)
  console.log(`Deployed Token implementation at ${Token.address} (tx hash: ${Token.deployTransaction.hash} )`);


  const TREXImplementationAuthority = await ethers.deployContract("TREXImplementationAuthority", [true, zeroAddress, zeroAddress]);
  console.log(`\nDeploying TREXImplementationAuthority implementation at ${TREXImplementationAuthority.address} ... (tx hash: ${TREXImplementationAuthority.deployTransaction.hash} )`);
  await TREXImplementationAuthority.deployed();
  AddressBook.set("IA", TREXImplementationAuthority.address)
  console.log(`Deployed TREXImplementationAuthority implementation at ${TREXImplementationAuthority.address} (tx hash: ${TREXImplementationAuthority.deployTransaction.hash} )`);

  const ia = TREXImplementationAuthority__factory.connect(TREXImplementationAuthority.address, deployer);
  let addUVR = await ia.addAndUseTREXVersion({ major: 1, minor: 0, patch: 0 }, {
    tirImplementation: TrustedIssuersRegistry.address,
    ctrImplementation: ClaimTopicsRegistry.address,
    irImplementation: IdentityRegistry.address,
    irsImplementation: IdentityRegistryStorage.address,
    mcImplementation: ModularCompliance.address,
    tokenImplementation: Token.address
  })
  console.log("addUV txHash:", (await addUVR.wait()).transactionHash);


  const TREXFactory = await ethers.deployContract("TREXFactory", [TREXImplementationAuthority.address, AddressBook.get("IdFactory")]);
  console.log(`\nDeploying TREXFactory at ${TREXFactory.address} ... (tx hash: ${TREXFactory.deployTransaction.hash} )`);
  await TREXFactory.deployed();
  AddressBook.set("TREXFactory", TREXFactory.address)
  console.log(`Deployed TREXFactory at ${TREXFactory.address} (tx hash: ${TREXFactory.deployTransaction.hash} )`);

  let setFR = await ia.setTREXFactory(TREXFactory.address);
  console.log("setF txHash:", (await setFR.wait()).transactionHash);


  const IAFactory = await ethers.deployContract("IAFactory", [TREXFactory.address]);
  console.log(`\nDeploying IAFactory at ${IAFactory.address} ... (tx hash: ${IAFactory.deployTransaction.hash} )`);
  await IAFactory.deployed();
  AddressBook.set("IAFactory", IAFactory.address)
  console.log(`Deployed IAFactory at ${IAFactory.address} (tx hash: ${IAFactory.deployTransaction.hash} )`);

  let setIAFR = await ia.setIAFactory(IAFactory.address);
  console.log("setIAF txHash:", (await setIAFR.wait()).transactionHash);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
