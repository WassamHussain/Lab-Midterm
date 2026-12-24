const productNotFound = res => res.status(404).render('404', { message: 'Product not found' });
module.exports = productNotFound;
