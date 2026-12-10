import Loader from "@/components/crm/Loader";

// Przejście między stronami CRM (menu, filtry, karty): kropka objeżdża kwadrat, dopóki serwer nie odda strony.
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-plum-900">
      <Loader className="size-10" label="Wczytuję" />
    </div>
  );
}
