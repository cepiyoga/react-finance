import {Plus} from 'lucide-react'

export default function ButtonRedAdd(props) {
    return (
        <>
            <button
                className={` bg-red-500 text-white rounded hover:bg-red-700 hover:cursor-pointer`}>
                <div className="flex items-center justify-between p-1">
                    <Plus className={`h-5`}/>{props.name}
                </div>
            </button>
        </>
    )
}