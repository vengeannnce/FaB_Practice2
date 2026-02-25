const express = require('express');
const app = express();
const port = 3000;

//middleware для парсинга JSON
app.use(express.json());

//имитация базы данных
let products = [
    { id: 1, name: 'Ноутбук', cost: 50000 },
    { id: 2, name: 'Мышь', cost: 1500 },
    { id: 3, name: 'Клавиатура', cost: 3000 }
];

//главная страница
app.get('/', (req, res) => {
    res.send('API товаров запущен!');
});

app.get('/products', (req, res) => {
    res.json(products);
});

//получить товар по ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) {
        return res.status(404).send('Товар не найден');
    }
    res.json(product);
});

//добавить новый товар
app.post('/products', (req, res) => {
    const { name, cost } = req.body;
    if (!name || !cost) {
        return res.status(400).send('Необходимо указать название и стоимость');
    }
    const newProduct = {
        id: Date.now(),
        name,
        cost
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

//редактировать товар по ID
app.patch('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) {
        return res.status(404).send('Товар не найден');
    }
    const { name, cost } = req.body;
    if (name !== undefined) product.name = name;
    if (cost !== undefined) product.cost = cost;
    res.json(product);
});

//удалить товар по ID
app.delete('/products/:id', (req, res) => {
    const initialLength = products.length;
    products = products.filter(p => p.id != req.params.id);
    
    if (products.length === initialLength) {
        return res.status(404).send('Товар не найден');
    }
    res.send('Товар удален');
});


app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});