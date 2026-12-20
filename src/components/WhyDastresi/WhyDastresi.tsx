import image_1 from "../../assets/images/whyDastresi/icon1.png"
import image_2 from "../../assets/images/whyDastresi/icon2.png"
import image_3 from "../../assets/images/whyDastresi/icon3.png"
import image_4 from "../../assets/images/whyDastresi/icon4.png"
const WhyDastresi = () => {
    const whyDastresiData=[
        {
            id:"1",
            image:image_1,
            title:"مشاوره تخصصی برای خرید محصول",
            text:" برای خرید هر محصول با تیم دسترسی در ارتباط باشید تا بهترین انتخاب رو انجام دهید."
        },
        {
            id:"2",
            image:image_2,
            title:"قیمت مناسب با بالاترین کیفیت",
            text:" گروه دسترسی در تلاش است که  کالای با کیفیت را با مناسب‌ترین قیمت به دست شما برساند."
        },
        {
            id:"3",
            image:image_3,
            title:"ارسال سریع",
            text:" ارسال از طریق تیپاکس، پست پیشتاز و پیک موتوری (ویژه تهران) صورت می گیرد."
        },
        {
            id:"4",
            image:image_4,
            title:"امکان خرید حضوری",
            text:" مشتری گرامی جهت خرید حضوری می‌توانید به آدرس مندرج در پایین سایت مراجعه نمایید."
        }
    ]
    return ( 
        <section className="hidden md:flex max-w-313 mx-auto flex-col gap-4 py-0 pt-10 px-4">
            <h3 className="text-center font-semibold text-2xl">چرا دسترسی رو برای خرید انتخاب کنیم؟</h3>
            <div className="flex items-center justify-between">
                {whyDastresiData.map(item=>{
                    return <div key={item.id} className="flex flex-col ga items-center gap-3 px-5 *:text-center h-58.5">
                        <img className="w-16" src={item.image} alt={item.title} />
                        <p className="font-semibold h-12 xl:leading-12">{item.title}</p>
                        <p className="text-sm">{item.text}</p>
                    </div>
                })}
            </div>
        </section>
     );
}
 
export default WhyDastresi;