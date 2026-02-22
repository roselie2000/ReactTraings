import './MyStyles.css';

function ProductDisplayCard() {

    function showdetails() {
        let name;
        let price;
        let status;
        const productName = document.getElementById("prod_name").value;
        if("notebooks" == productName.toLowerCase()) {
            name = "NoteBooks";
            price = "Rs. 45";
            status = "In Stock";
        } else if("pens" == productName.toLowerCase()) {
            name = "Pens";
            price = "Rs. 10";
            status = "In Stock";
        } else if ("pencils" == productName.toLowerCase()) {
            name = "Pencils";
            price = "Rs. 5";
            status = "Out of Stock";
        } else if ("erasers" == productName.toLowerCase()) {
            name = "Erasers";
            price = "Rs. 5";
            status = "In Stock";
        } else if ("pencil boxes" == productName.toLowerCase()) {
            name = "Pencil Boxes";
            price = "Rs. 100";
            status = "Out of Stock";
        } else {
            name = productName;
            price = "Rs. 0";
            status = "We never sales this type of products";
        }

        document.getElementById("display").innerHTML = `<h3> ${name} </h3>
        <ul><li>Price : ${price}</li><li>${status}</li></ul>`
    }

    return (
    <>
      <div><h2 className='title'>Product Display Card</h2></div>
      <div className='center-part mar-top-30 font-color-brown'><h3>Our Products</h3></div>
      <div className="center-part mar-top-30">
        <ul className='menu'>
            <li>NoteBooks</li>
            <li>Pens</li>
            <li>Pencils</li>
            <li>Erasers</li>
            <li>Pencil boxes</li>
        </ul>
      </div>
        <div className='center-part mar-top-20'>
        <label className='center-part mar-top-30'>Enter your Product Name</label>
        <input type='text' id='prod_name'/>
      </div>
      <div className='flex-row'><button onClick={showdetails} className='bg-colour-brown'>Show Details</button></div>

      <div id="display" className='menu center-part mar-top-20'></div>
    </>
  )
}

export default ProductDisplayCard;