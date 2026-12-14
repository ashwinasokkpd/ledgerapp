import { useState, useEffect } from "react";
import useAuth from "../AuthContext.jsx";
import HttpClient from "../httpClient.js";
import CustomerHeader from "./CustomerHeader.jsx";

const CustomerDashboard = () => {
  const { loginUser } = useAuth();
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchAccount = async () => {
      if (loginUser?.id) {
        try {
          const response = await HttpClient.get(
            `/ledger/account/from-ownerid/${loginUser.id}`
          );
          setAccount(response.data);
        } catch (error) {
          console.error("Failed to fetch account details:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchAccount();
  }, [loginUser]);

  const handleCopyUuid = () => {
    if (account?.id) {
      navigator.clipboard.writeText(account.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Format balance nicely (change 'INR' / 'en-IN' to 'USD' / 'en-US' if needed)
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <CustomerHeader />

      <main className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-md">
          {/* Greeting */}
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {loginUser?.username || "Customer"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Here is an overview of your ledger account
            </p>
          </div>

          {/* Account Card */}
          {loading ? (
            <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl animate-pulse">
              <div className="w-24 h-4 mb-3 bg-gray-200 rounded"></div>
              <div className="w-48 h-10 mb-6 bg-gray-200 rounded"></div>
              <div className="w-full h-10 bg-gray-100 rounded-lg"></div>
            </div>
          ) : account ? (
            <div className="p-6 bg-white border border-gray-100 shadow-lg rounded-2xl">
              {/* Balance Section */}
              <div className="pb-6 border-b border-gray-100">
                <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                  Available Balance
                </span>
                <p className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900">
                  {formatCurrency(account.balance)}
                </p>
              </div>

              {/* Account UUID Section */}
              <div className="pt-5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-gray-500">
                    Account UUID
                  </span>
                  {copied && (
                    <span className="text-xs font-medium text-emerald-600">
                      Copied!
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                  <code className="text-xs text-gray-600 truncate select-all">
                    {account.id}
                  </code>
                  <button
                    onClick={handleCopyUuid}
                    title="Copy Account UUID"
                    className="px-2.5 py-1 text-xs font-medium text-gray-700 transition bg-white border border-gray-200 rounded-md shadow-xs hover:bg-gray-100 active:scale-95 shrink-0"
                  >
                    {copied ? "✓" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center bg-white border border-red-100 rounded-2xl">
              <p className="text-sm text-red-600">
                Unable to load account details. Please try again later.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;
