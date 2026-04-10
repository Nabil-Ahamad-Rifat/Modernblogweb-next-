export const datafactch = async (catagori:string='',search:string='') => {
    try {
        const datas = await fetch("https://jsonplaceholder.typicode.com/posts")
        if(!datas.ok){
            throw new Error("data not found")
        }
        console.log(catagori,search)
        const data = await datas.json()
        return data
    }

    catch (error) {
console.log(`message::${error}`)
    }
}




