const { ethers } = require("ethers");
// Ganache RPC
const provider = new ethers.providers.JsonRpcProvider(
  "http://127.0.0.1:7545"
);

// 🔑 Private key from Ganache (WITHOUT 0x)
const privateKey = "bd664d4e9ba68811598091aac4a7f44cf19d3b52ea587ae3666111c44fd494c6";

// Wallet
const wallet = new ethers.Wallet(privateKey, provider);

// 📄 Contract details
const contractAddress = "0xf8e81D47203A594245E36C48e151709F0C19fBe8";
const contractABI = [
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "voteHash",
				"type": "bytes32"
			}
		],
		"name": "castVote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getTotalVotes",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "hasVoted",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "voteHashes",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

const votingContract = new ethers.Contract(
  contractAddress,
  contractABI,
  wallet
);

module.exports = votingContract;
