let originalMessage = "";
let originalDigest = "";

function generateDigest(){

let message = document.getElementById("message").value;
let algorithm = document.getElementById("algorithm").value;

originalMessage = message;

let digest="";

switch(algorithm){

case "MD5":
digest = CryptoJS.MD5(message).toString();
break;

case "SHA1":
digest = CryptoJS.SHA1(message).toString();
break;

}

originalDigest = digest;

document.getElementById("digest").innerText = digest;

}

function verify(message,digest){

let algorithm = document.getElementById("algorithm").value;

let newDigest="";

switch(algorithm){

case "MD5":
newDigest = CryptoJS.MD5(message).toString();
break;

case "SHA1":
newDigest = CryptoJS.SHA1(message).toString();
break;

}

document.getElementById("receivedMsg").innerText = message;
document.getElementById("receivedDigest").innerText = digest;

if(newDigest === digest){

document.getElementById("result").innerText="SUCCESS : Message Integrity Verified";
document.getElementById("result").style.color="green";

}
else{

document.getElementById("result").innerText="FAILURE : Message Modified";
document.getElementById("result").style.color="red";

}

}

function case1(){

verify(originalMessage,originalDigest);

}

function case2(){

let modifiedMessage = originalMessage + " hacked";

verify(modifiedMessage,originalDigest);

}

function case3(){

let modifiedDigest = originalDigest + "123";

verify(originalMessage,modifiedDigest);

}