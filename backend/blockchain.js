const { ethers } = require("ethers");
// Ganache RPC
const provider = new ethers.providers.JsonRpcProvider(
  "http://127.0.0.1:7545"
);

// 🔑 Private key from Ganache (WITHOUT 0x)
const privateKey = "754ca5d521b4ed906de1f9f8c6fb6869c6e150f75ee6bb68cdc22e5c79c9a6ab";

// Wallet
const wallet = new ethers.Wallet(privateKey, provider);

// 📄 Contract details
const contractAddress = "0x358AA13c52544ECCEF6B0ADD0f801012ADAD5eE3";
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
