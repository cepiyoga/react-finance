import PageHeader from "@/components/page-header";
import Trend from "@/components/trend";
import ButtonRedAdd from "@/components/btn-red-add";

export default function PlavgroundPage() {
    return (

        <main className={`space-y-8`}>
            <h1 className={`text-4xl mt-8`}>Playground</h1>
            <ButtonRedAdd name={'Tambah'}/>

            <div>
                <h2 className={`mb-4 tex-lg font-mono`}>PageHeader</h2>
                <hr className={`mb-4 border border-gray-200 dark:border-gray-800`}/>
                <div>
                    <PageHeader/>
                </div>
            </div>

            <div className="container mx-2">
                <h2 className={`mb-4 tex-lg font-mono`}>Trend</h2>
                <hr className={`mb-4 border border-gray-200 dark:border-gray-800`}/>
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6`}>
                    <Trend type={`Income`} amount={200000} prevAmount={130000}/>
                    <Trend type={`Saving`} amount={600000} prevAmount={800000}/>
                    <Trend type={`Expense`} amount={850000} prevAmount={850000}/>
                    <Trend type={`Investment`} amount={765000} prevAmount={800000}/>
                </div>
            </div>

        </main>

    )
}