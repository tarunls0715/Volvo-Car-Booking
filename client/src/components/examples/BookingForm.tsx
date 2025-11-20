import BookingForm from "../BookingForm";

export default function BookingFormExample() {
  const handleSubmit = (data: any) => {
    console.log("Booking submitted:", data);
  };

  return (
    <div className="p-8 max-w-2xl">
      <BookingForm onSubmit={handleSubmit} />
    </div>
  );
}
