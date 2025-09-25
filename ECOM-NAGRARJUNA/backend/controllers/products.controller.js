const product =require("../models/products")


//GET
exports.getProducts = async (req, res) => {
    try  {
        let products = await product.find();
        //Filter
        if (req.query.category) {
            products = products.filter(
                (p) => p.category.toLocalLowerCase() == req.query.category.toLocalLowerCase()
            )
        }
        //Sort
        if(req.query.sort === "low-high") {
            products.sort((a,b) => a.price - b.price);
        }else if (req.query.sort === "high-low") {
            products.sort((a, b) => b.price -a.price);
        }
        res.json(products);
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
};
    
    //Post
    exports.addProduct =async (req, res) => {
        try{
            const { name, price, description, category } =req.body;
            const newProduct = new product({name, price, description,category });
            await newProduct.save();
            res.status(201).json(newProduct);
        }catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
        //UPADATE
        exports.updateProduct =async(req, res) => {
            try{
                const {id} = req.params;
                const {name, price, description, category} = req.body;

                const updateProduct = await product.findByIdAndUpdate(
                    id,
                    {name, price, description, category},
                    {new: true}//new updated doc
                )

                if(!updateProduct){
                    return res.status(404).json({message: "product not found"})
                }
                res.json(updateProduct);
            }catch(error){
                return res.status(404).json({message: error.message})
            
            }
        }
        //DELETE
        exports.deleteProduct = async(req,res)=> {
            try{
                const {id} =req.params;
                const deleteProduct = await product.findByIdAndDelete(id);
                if(!deletedProduct){
                    return res.status(404).json({message: "product not found"})
                }
                res.json({message: "Product Deleted Succussfully!"})
            }catch(error){
                return res.status(400).json({ message: error.message })
            }
        }


    
    