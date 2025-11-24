// Import the Node.js file system module for reading files
//import fs from 'fs';
// Import the Node.js path module for handling file and directory paths
//import path from 'path';
import got from 'got';

// Create a path to the 'data' directory in the current working directory
const starDataSpot = "https://dev-anton-cs-55-13-week12.pantheonsite.io/wp-json/wp/v2/stars/";
const warDataSpot = "https://dev-anton-cs-55-13-week12.pantheonsite.io/wp-json/wp/v2/wars/";
const tradeDataSpot = "https://dev-anton-cs-55-13-week12.pantheonsite.io/wp-json/wp/v2/trades/";


// Function that retrieves all posts, sorts them alphabetically by title, and returns a simplified array
export async function getSortedStarData(){
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(starDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Sort the parsed JSON data alphabetically by title
  jsonParsed.sort(function (a, b){
  // Sort the JSON data alphabetically
    return a.acf.star_name.localeCompare(b.acf.star_name);
  });
  // simplify the array to include just the id and star name data
  return jsonParsed.map(item => {
    // Create a new object with only the essential post properties
    return {
      id: item.id.toString(),
      star_name: item.acf.star_name
    }
  });
}
export async function getSortedWarData(){
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(warDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Sort the parsed JSON data alphabetically by title
  jsonParsed.sort(function (a, b){
  // Sort the JSON data alphabetically
    return a.acf.aggressor.localeCompare(b.acf.aggressor);
  });
  // simplify the array to include just the id and star name data
  return jsonParsed.map(item => {
    // Create a new object with only the essential post properties
    return {
      id: item.id.toString(),
      aggressor: item.acf.aggressor,
      defender: item.acf.defender
    }
  });
}

export async function getSortedTradeData(){
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(tradeDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Sort the parsed JSON data alphabetically by title
  jsonParsed.sort(function (a, b){
  // Sort the JSON data alphabetically
    return a.acf.resource.localeCompare(b.acf.resource);
  });
  // simplify the array to include just the id and star name data
  return jsonParsed.map(item => {
    // Create a new object with only the essential post properties
    return {
      id: item.id.toString(),
      resource: item.acf.resource
    }
  });
}

// Function that retrieves all post IDs and formats them for Next.js dynamic routing
export async function getAllStarPostIds() {
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(starDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Pass the id data as a parameter
  let jsonMap = jsonParsed.map((item) => {
    // Give the id data to the function to pass along
    return {
      params: {
        id: item.id.toString()
      },
    };
  });
  console.log(jsonMap);
  return jsonMap;
}
export async function getAllTradePostIds() {
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(tradeDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Pass the id data as a parameter
  let jsonMap = jsonParsed.map((item) => {
    // Give the id data to the function to pass along
    return {
      params: {
        id: item.id.toString()
      },
    };
  });
  console.log(jsonMap);
  return jsonMap;
}

export async function getAllWarPostIds() {
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(warDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Pass the id data as a parameter
  let jsonMap = jsonParsed.map((item) => {
    // Give the id data to the function to pass along
    return {
      params: {
        id: item.id.toString()
      },
    };
  });
  console.log(jsonMap);
  return jsonMap;
}

// Function that retrieves a specific post by ID and returns its data or a default invalid post
export async function getStarPostData(idReq){
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(starDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Filter the posts array to find the post with the matching ID
  const objMatch = jsonParsed.filter(obj =>{
    // Compare the post's ID (converted to string) with the provided ID parameter
    return obj.id.toString() === idReq;
  });
  // Check if no post was found with the given ID
  let objReturned;
  if (objMatch.length > 0){
    // Return the found post data if a matching post was found
    objReturned = objMatch[0];
  } else {
    
    // If no post was found, return a default object
    objReturned = {};
  }
  return objReturned;
}
export async function getTradePostData(idReq){
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(tradeDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Filter the posts array to find the post with the matching ID
  const objMatch = jsonParsed.filter(obj =>{
    // Compare the post's ID (converted to string) with the provided ID parameter
    return obj.id.toString() === idReq;
  });
  // Check if no post was found with the given ID
  let objReturned;
  if (objMatch.length > 0){
    // Return the found post data if a matching post was found
    objReturned = objMatch[0];
  } else {
    
    // If no post was found, return a default object
    objReturned = {};
  }
  return objReturned;
}

export async function getWarPostData(idReq){
  // Get the parsed JSON data containing all posts
  let jsonPost;
  try {
    jsonPost = await got(warDataSpot);
    console.log(jsonPost.body);
  } catch(error) {
    jsonPost.body = [];
    console.log(error);
  }

  // Parse the JSON string into a JavaScript object
  const jsonParsed = JSON.parse(jsonPost.body);
  // Filter the posts array to find the post with the matching ID
  const objMatch = jsonParsed.filter(obj =>{
    // Compare the post's ID (converted to string) with the provided ID parameter
    return obj.id.toString() === idReq;
  });
  // Check if no post was found with the given ID
  let objReturned;
  if (objMatch.length > 0){
    // Return the found post data if a matching post was found
    objReturned = objMatch[0];
  } else {
    
    // If no post was found, return a default object
    objReturned = {};
  }
  return objReturned;
}