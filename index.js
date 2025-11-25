let products=[
    {nameproduct:"pen",price:"30DA",category:"shool_supplies"},
    {nameproduct:"pencil",price:"20DA", category:"shool_supplies"},
    {nameproduct:"ruler",price:"50DA",category:"shool_supplies"},
    {nameproduct:"notebook",price:"90DA",category:"shool_supplies"},
    {nameproduct:"shool bag",price:"1500DA",category:"shool_supplies"},
    {nameproduct:"book",price:"500DA",category:"shool_supplies"},
    {nameproduct:"scissor",price:"200DA",category:"shool_supplies"},
    {nameproduct:"calculator",price:"450DA",category:"shool_supplies"},
];
products.forEach((product)=>{
    console.log(`the name of products is ${product.nameproduct},the price is ${product.price},the category is ${product.category}`)
})