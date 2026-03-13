async function permittedCharacters(){
    let groups = [];
    
    if(process.env.UPPERCASE_LETTERS === "true")
        groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

    if(process.env.LOWERCASE_LETTERS === "true")
        groups.push("abcdefghijklmnopqrstuvwxyz");
    
    if(process.env.NUMBERS === "true")
        groups.push("1234567890");
    
    if(process.env.SPECIAL_CHARACTERS === "true")
        groups.push("!@#$%^&*+-=[]{};:,.?~");

    return groups;
    


}

export default permittedCharacters;