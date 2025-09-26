const express = require('express');
const app = express();
app.use(express.json());

// In-memory data (sample)
let items = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Orange" }
];

// GET - All items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// GET - Single item
app.get('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  item ? res.json(item) : res.status(404).send('Item not found');
});

// POST - New item
app.post('/api/items', (req, res) => {
const { id, name } = req.body;
if (items.some(i => i.id === id)) {
    return res.status(400).send('Item with this ID already exists');
}
const item = { id, name };
  items.push(item);
  res.status(201).json(item);
});

// PUT - Update item
app.put('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).send('Item not found');
  item.name = req.body.name;
  res.json(item);
});

// DELETE - Remove item
app.delete('/api/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Item not found');
  const deleted = items.splice(index, 1);
  res.json(deleted[0]);
});
// DELETE - Remove all items
app.delete('/api/items', (req, res) => {
    items = [];
    res.send('All items have been removed');
});
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
