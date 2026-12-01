import { Suspense } from "react";
import type { Metadata } from "next";
import { privatePage } from "@/app/seo";
import { Building2, MapPin, Phone } from "lucide-react";
import { getSavedAddresses } from "@/services/actions/order.actions";
import Loading from "../../_components/Loading/Loading";
import NoItems from "../../_components/NoItems/NoItems";
import AddAddress from "./AddAddress";
import DeleteAddress from "./DeleteAddress";

export const metadata: Metadata = {
  title: "My Addresses | Vendora",
  ...privatePage,
};

const RenderDesign = async () => {
  const addresses = await getSavedAddresses();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">My Addresses</h2>
          <p className="text-sm text-gray-500">
            Manage your saved delivery addresses
          </p>
        </div>
        <AddAddress />
      </div>

      {!addresses.length ? (
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
          <NoItems
            icon={MapPin}
            title="No saved addresses"
            description="Use Add Address above: saved addresses make checkout faster, just pick one and your order is on its way."
            action={{ label: "Go Shopping", href: "/products" }}
          />
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <li
              key={address._id}
              className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary-100 hover:shadow-md"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-800">{address.name}</h3>
                  <DeleteAddress addressId={address._id} name={address.name} />
                </div>
                <p className="text-sm text-gray-500">{address.details}</p>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Phone className="size-3.5" aria-hidden="true" />
                    {address.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Building2 className="size-3.5" aria-hidden="true" />
                    {address.city}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const AddressesPage = () => {
  return (
    <Suspense fallback={<Loading label="Loading your addresses" />}>
      <RenderDesign />
    </Suspense>
  );
};

export default AddressesPage;
