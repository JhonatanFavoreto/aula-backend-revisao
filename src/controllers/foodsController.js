import * as model from '../models/foodsModel.js';

export const getAll = async (req, res) => {
    try {
        const items = await model.findAll(req.query);
        if (!items || items.length === 0) return res.status(200).json({ message: 'Nenhum registro encontrado.' });
        res.json(items);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registros' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Corpo da requisição vazio. Envie os dados do exemplo!' });
        }

        const { name, description, category, price, available } = req.body;

        if (!name) return res.status(400).json({ error: 'O nome (name) é obrigatório!' });
        if (!category) return res.status(400).json({ error: 'A categoria (category) é obrigatória!' });
        if (price === undefined || price === null || price === '') return res.status(400).json({ error: 'O preço (price) é obrigatório!' });
        if (available !== undefined && typeof available !== 'boolean') return res.status(400).json({ error: 'O campo (available) deve ser booleano.' });

        const numericPrice = parseFloat(price);
        if (Number.isNaN(numericPrice) || numericPrice < 0) return res.status(400).json({ error: 'O preço (price) deve ser um número positivo!' });

        const allowedCategories = ['Entrada', 'Prato Principal', 'Sobremesa', 'Bebida'];
        if (!allowedCategories.includes(category)) return res.status(400).json({ error: `A categoria (category) deve ser uma das: ${allowedCategories.join(', ')}.` });

        const data = await model.create({ name, description, category, price: numericPrice, available: available !== undefined ? available : true });

        res.status(201).json({ message: 'Registro cadastrado com sucesso!', data });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        const data = await model.findById(id);
        if (!data) return res.status(404).json({ error: 'Registro não encontrado.' });
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registro' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        if (!req.body || Object.keys(req.body).length === 0) return res.status(400).json({ error: 'Corpo da requisição vazio.' });
        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });
        const exists = await model.findById(id);
        if (!exists) return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        const data = await model.update(id, req.body);
        res.json({ message: `O registro "${data.name}" foi atualizado com sucesso!`, data });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar registro' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });
        const exists = await model.findById(id);
        if (!exists) return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        await model.remove(id);
        res.json({ message: `O registro "${exists.name}" foi deletado com sucesso!`, deletado: exists });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar registro' });
    }
};

export const getByName = async (req, res) => {
    try {
        const { name } = req.params;
        const data = await model.findByName(name);
        if (!data || data.length === 0) return res.status(404).json({ error: 'Nenhum registro encontrado com esse nome.' });
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar por nome:', error);
        res.status(500).json({ error: 'Erro ao buscar registro por nome' });
    }
};

export const getByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const data = await model.findByCategory(category);
        if (!data || data.length === 0) return res.status(404).json({ error: 'Nenhum registro encontrado nessa categoria.' });
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar por categoria:', error);
        res.status(500).json({ error: 'Erro ao buscar registro por categoria' });
    }
};

export const availableFoods = async (req, res) => {
    try {
        const { available } = req.params;
        if (available !== 'true' && available !== 'false') return res.status(400).json({ error: 'O parâmetro available deve ser "true" ou "false".' });
        const isAvailable = available === 'true';
        const data = await model.findAvailable(isAvailable);
        if (!data || data.length === 0) return res.status(404).json({ error: `Nenhum item ${isAvailable ? 'disponível' : 'indisponível'} encontrado.` });
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar itens por disponibilidade:', error);
        res.status(500).json({ error: 'Erro ao buscar itens por disponibilidade' });
    }
};

export const listPrice = async (req, res) => {
    const { minPrice, maxPrice } = req.query;
    try {
        const data = await model.listPrice(minPrice, maxPrice);
        if (!data || data.length === 0) return res.status(404).json({ error: 'Nenhum item encontrado nessa faixa de preço.' });
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar itens por faixa de preço:', error);
        res.status(500).json({ error: 'Erro ao buscar itens por faixa de preço' });
    }
};