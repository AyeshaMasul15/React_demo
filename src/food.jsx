function Food() {
    const food1 = "pizza";
    const food2 = "Ice cream";

    return(
        <>
           <h2>Food Menu</h2>
           <ul>
               <li>Biryani</li>
               <li>{food1}</li>
               <li>{food2.toUpperCase()}</li>
            </ul>
        </>
    );
}
export default Food;