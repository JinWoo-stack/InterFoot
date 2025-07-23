
export default function Notif({notif, alert, setNotif, error = Boolean}) {
    if (notif) {
        setTimeout(() => {
            setNotif(false)
            location.reload()
        }, 3000)
    }
    return (
        <>
            {notif &&
                <div className="w-full absolute top-5 flex justify-center items-center notif z-50">
                    <p className={error ? "bg-red-800 text-[15px] font-semibold px-5 rounded-lg" : "bg-green-800 text-[15px] font-semibold px-5 rounded-lg"}>{alert}</p>
                </div>
            }
        </>
    )
} 
