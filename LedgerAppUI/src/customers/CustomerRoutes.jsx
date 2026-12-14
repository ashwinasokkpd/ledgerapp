import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute.jsx";
import CustomerDashboard from "./CustomerDashboard.jsx";
import FundTransferFromSelfPage from "./FundTransferFromSelfPage.jsx"
import Deposit from "./Deposit.jsx";
import Withdraw from "./Withdraw.jsx";
import Transactions from "./Transactions.jsx";
const CustomerRoutes = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]} />}>
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="self-fund-transfer" element={<FundTransferFromSelfPage />} />
        <Route path="self-deposit" element={<Deposit />} />
        <Route path="self-withdraw" element={<Withdraw />} />
        <Route path="transactions" element={<Transactions />} />
      </Route>
    </Routes>
  );
};
export default CustomerRoutes;
