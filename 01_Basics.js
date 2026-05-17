console.log("Hello, World!");
let a=10
console.log(a);
let s = "Hi";
s += " Dev";
console.log(s);
//console.log(ProcessingInstruction.platform);
/*
//following function describes merging of two sorted arrays
function mergeSortedArrays(arr1, arr2) {
    let mergedArray = [];
    let i = 0, j = 0;           
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            mergedArray.push(arr1[i]);
            i++;
        } else {
            mergedArray.push(arr2[j]);
            j++;
        } 
    }
    // Push any remaining elements from either array
    while (i < arr1.length) {
        mergedArray.push(arr1[i]);
        i++;
    }
    while (j < arr2.length) {
        mergedArray.push(arr2[j]);
        j++;
    }
    return mergedArray;
}
    */
   var x=5;
   console.log(x)
   var raj = "Raj";
   console.log(raj);
   var x=8;
    console.log(x);
   let firstname= 'Prafulla';   
   let fullname = `Hi ${firstname}  Kumar`;
   console.log(fullname);

   let env= "Staging";
   env= "Production";
   const userID=7302;
   const apiUrl= `https://api-${env}.tekion.com/users/${userID}`;
   console.log(apiUrl);
/*
   const rowIndex=3;
   const columnName= "email";
   await page.locator(`table tr:nth-child(${rowIndex}) td[data-column="${columnName}"]`).textContent();
   */
    const Testname="Login test";
    const status ="Failed";
    const Duration = 2.3;
    console.log(`Test ${Testname}   has status ${status} and duration ${Duration} seconds.`);
/*
    const testCase="checkout-flow";
     const timestamp=Date.now  ;
     await page.screenshot({ path: `screenshots/${testCase}-${timestamp}.png` });
      
   */