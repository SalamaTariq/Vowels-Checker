function checkVowels(){
    let text=document.getElementById("text").value.toLowerCase();
    let vowels=["a","e","i","o","u"];
    let vowelCount=0;

    for( let i=0; i<text.length; i++){
        if(vowels.includes(text[i])){
        vowelCount++;
        }
    }
    document.getElementById("result").textContent="Total Vowels: "+vowelCount
}
