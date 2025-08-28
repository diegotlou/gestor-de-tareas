import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function Calendario({ selectedDate, onChange, isInline }) {
    return (
        <>
            <DatePicker
                selected={selectedDate}
                onChange={onChange}
                inline={isInline}
                className="border-none mt-1.5 font-light"
                calendarClassName="bg-white size-fit p-4 mx-2 shadow-lg rounded-lg"
                dayClassName={(date) =>
                    "rounded-full hover:bg-blue-100 w-8 h-8 flex items-center justify-center"
                }
                highlightDates={[selectedDate, new Date()]}
            />
        </>
    );
}
