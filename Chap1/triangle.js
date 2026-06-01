
let s1 = 2;
let s2 = 22;
let s3 = 23;

if(s1===s2 && s2===s3)
{
    console.log("Equilateral Triangle");
}

else if(s1===s2  || s2===s3 || s3===s1 ) 
{
    console.log("iso Triangle");
}

else
{
    console.log("Scale Triangle")
}