
let test_passed = false;
let attempt = 0 ;
 
do 
{
attempt++;
    console.log("Attempt " + attempt + "  : Running test...");
    test_passed = (attempt === 3);
}
while(!test_passed && attempt < 5);

console.log("Test completed after " + attempt + " attempt");
