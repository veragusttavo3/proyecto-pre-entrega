const [,,method,resource,...params]= process.argv;
const API_BASE_URL = 'https://fakestoreapi.com';


//const fetchAPI = async ()=>{}
async function fetchApi(endpoint,option={}){
    try{
        const response = await fetch(`${API_BASE_URL}${endpoint}`,option)
        if(!response.ok){
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    }
    catch(err){
        console.console.error('Error en la peicion:',err.message);
        
    }
}

async function getAllPoducts() {
    console.log('Consultando Todos los productos \n');

    const products = await fetchApi('/products')
    console.log('Productos obtenidos:');
    console.log(JSON.stringify(products,null,2));   
}

async function getProductById(productId){
    //validar ID sea numero

    if(isNaN(productId)){
    console.error('El ID debe ser un numero');
    process.exit(1);
    
    }
    console.log(`Consultando producto con el ID: ${productId}...\n`);
    
    const product = await fetchApi(`/products/${productId}`)
    console.log('Productos obtenido:');
    console.log(JSON.stringify(product,null,2));

}

async function createProduct(title,price,category){
    console.log('➕ Creando nuevo producto.... \n');

    const priceNumber = parseFloat(price);
if(isNaN(priceNumber)|| priceNumber<=0){
    console.error('El precio debe ser un numero valido mayor a cero 0');
    process.exit(1);
    
}

    const newProduct = {
        title,
        price: priceNumber,
        category,
        description: `producto ${title} creado desde CLI`,
        image: 'http://via.placeholder.com/200'
    }
    
    const options = {
        method: 'POST',
        Headers:{
            'Content-type ': 'application/json' 
        },
        body: JSON.stringify(newProduct)
    }

    const result = await fetchApi('/products',options)
    console.log('Producto creado exitosamente.');
    console.log(JSON.stringify(products,null,2));   
    
} 

async function deleteProduct(productId){
    //validar ID sea numero

    if(isNaN(productId)){
    console.error('El ID debe ser un numero');
    process.exit(1);
    
    }

    console.log(` eliminando producto con ID : ${productId}...\n`);

    
    const options = {
        method: 'DELETE'
    };

    const result = await fetchApi(`/products/${productId}`,options)
    console.log('Producto eliminado exitosamente.');
    console.log(JSON.stringify(products,null,2));   
    
} 

function showHelp() {
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    🛍️  GESTOR DE PRODUCTOS - FAKE STORE API
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 COMANDOS DISPONIBLES:

📦 Consultar todos los productos:
   npm run start GET products
   npm run start GET users


🔍 Consultar producto específico:
   npm run start GET products/<productId>
   Ejemplo: npm run start GET products/15

➕ Crear nuevo producto:
   npm run start POST products <title> <price> <category> <img>
   Ejemplo: npm run start POST products "Remera Nueva" 300 remeras http://www.ejemplo.com/img.png

🗑️  Eliminar producto:
   npm run start DELETE products/<productId>
   Ejemplo: npm run start DELETE products/7

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
}

async function processCommand() {
    
    if (!method || !resource) {
        showHelp();
        process.exit(1);
    }
    const httpMethod = method.toUpperCase();

    switch(httpMethod){
        case 'GET':
            if(resource.includes('/')){
                const[,productId]= resource.split('/');
                await getProductById(productId);

            }else if(resource==='products'){
                await getAllPoducts();
            }else {
                console.error('Recurso no valido. Usa "products" o "products/<id>"');
                process.exit(1);
            }
            break;
        case 'POST':
            if(resource==='products'){
                const [title,price,category]=params;

                if (!title||!price||!category) {
                    console.error('Fañtan parametros. uso npm run start POST products <title> <price> <category>');
                    process.exit(1);
                }

                await createProduct(title,price,category);
            } else{
                console.error('recurso no valido. Usa "products"');
                
            }
            break;
        case 'DELETE':
            if (resource.includes('/')) {
                const[,productId]= resource.split('/');
                await deleteProduct(productId);
            }else {
                console.error('Debes especificar el ID del producto. Uso npm run start DELETE products/<id>');
                process.exit(1);
            }
            break;
        default:
            console.error(`Metodo HTTP no soportado:${httpMethod}` );
            console.log('Metodos disponibles: GET, POST, DELETE');
            process.exit(1);
            

    }

}
processCommand();