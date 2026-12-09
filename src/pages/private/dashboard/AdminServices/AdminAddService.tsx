import AddServicePanel from "../../../../components/billing/AddServicePanel";
import { useAdminServicesData } from "./useAdminServicesData";
import AdminPageLayout from "./AdminPageLayout";
import { tr } from "../../../../i18n/translate";

export default function AdminAddService() {
  const { sources, displayedCategories, loading, error, loadAll } =
    useAdminServicesData();

  return (
    <AdminPageLayout
      title={tr("Agregar servicio")}
      description={tr(
        "Sumá un proveedor por su mail o palabras clave para que el escaneo empiece a detectarlo. ",
      )}
      badge={tr("{count} {label}", {
        count: sources.length,
        label:
          sources.length === 1
            ? tr("servicio propio")
            : tr("servicios propios"),
      })}
      loading={loading}
      error={error}
    >
      <div className="border-b border-[#CDE8E5] p-5 dark:border-[#616F39] md:p-6">
        <p className="mt-1 text-sm opacity-70">
          {" "}
          {tr(
            "Si un proveedor no aparece en la app, agregalo con su mail o con palabras que vengan en el asunto. El escaneo lo va a buscar igual que a los proveedores conocidos.",
          )}{" "}
        </p>
      </div>
      <AddServicePanel
        categories={displayedCategories}
        sources={sources}
        onChanged={loadAll}
      />
    </AdminPageLayout>
  );
}
