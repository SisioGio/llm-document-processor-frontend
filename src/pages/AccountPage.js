import React, { useEffect, useState } from "react";

import { motion } from "framer-motion";
import { Loader ,Eye, EyeOff, ClipboardCopy } from "lucide-react";
import apiClient from "../utils/apiClient";
const UserDashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingKey, setGeneratingKey] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(userData.api_key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await apiClient.get("/users/get");
        console.log("Fetching user data")
        const body =response.data
        
        
        // const body = {"pages_available": 20040, "pages_processed": 7, "verified": true, "api_key": "$2b$12$bnCNIa7QLcVeJgC2DOImau9BSeRVxcU05TRiBJ8mFMH0d3.MCDoWW", "orders": [{"quantity": 12000, "order_id": "AI_af80ae82-8c4e-4390-b2c2-fc9658845441", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a172yzifwKoUbMW3tcAJfoLDiIefQ8WpjveZgH6NqvRvhGRBx7ipUjtMCM", "status": "PAID"}, {"quantity": 100000, "order_id": "AI_e3a75a3a-07e4-469a-84d4-e29bc15a7884", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a12nIRYmzBM7CczfOC5i4VookbOzM4uVnJTLiBd2MBxG3IGAaCHKQjDddS", "status": "PAID"}, {"quantity": 20000, "order_id": "AI_def9c3bf-047b-4b15-9e42-b802dc25b238", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a16X4sU0GGsruWhvf3M5ThPHrmWbGOdxqJmTPsWxxBNoXaCan2CI7oJrv7", "status": "PAID"}, {"quantity": 1000000, "order_id": "AI_1af8774c-3bc5-4aab-af82-ec17866f868e", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a19OgNE3Wz31ZngXE4W1UeHPpGGvTn8U3yVRzf7xhIm23GD5Crn7R6lnG7", "status": "PAID"}, {"quantity": 10000000, "order_id": "AI_16a7e62f-d232-48f3-9b8a-875ad4b978f2", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a1k44gMLQBz3sKuw0tLHGGERs0rCUaSmSpo1PH61BNuFJUoeX3PlUKY3qe", "status": "PAID"}, {"quantity": 30, "order_id": "AI_e6948f47-011f-4d77-88a1-9f8a28235659", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a1yDdX9weud3GEByDWGmYmywvgujEizCpRkbbojXX7bWV9LllWOW4pHrpF", "status": "PAID"}, {"quantity": 1000, "order_id": "AI_e6d35ff5-6528-45ff-9f49-b4d836bb2fd1", "email": "alessiogiovannini23@gmail.com", "session_id": "cs_test_a1oQYWbK8NFYzJRKYo5kNUC4XjFSkrJ5S0N9JFV9mq8m2DJTsQn5VcfXpP", "status": "PAID"}]}
        setUserData(body);
      } catch (err) {
        console.error("Failed to fetch user data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  const generateApiKey = async () => {
    try {
      setGeneratingKey(true);
      const response = await apiClient.post("/users/key");
      const { api_key } = response.data;
      localStorage.setItem("api_key",api_key)
      setUserData((prev) => ({ ...prev, api_key }));
    } catch (err) {
      console.error("Failed to generate API key", err);
    } finally {
      setGeneratingKey(false);
    }
  };

  if (loading || !userData) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-indigo-800 via-purple-500 to-blue-800">
        <Loader className="animate-spin text-white w-8 h-8" />
      </div>
    );
  } 

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-r bg-indigo-800 py-10 px-4">
      <motion.div
        className="w-full max-w-4xl bg-indigo-800 bg-opacity-70 backdrop-blur-xl text-white p-8 rounded-3xl shadow-2xl border border-white/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-center mb-6">👤 User Dashboard</h1>

        <div className="mb-6">
          <p className="text-lg">
            <strong>Pages Available:</strong>{" "}
            <span className="text-green-300">{userData.pages_available}</span>
          </p>
          <p className="text-lg">
            <strong>Pages Processed:</strong>{" "}
            <span className="text-blue-200">{userData.pages_processed}</span>
          </p>
          <p className="text-lg">
            <strong>Verified:</strong>{" "}
            <span className={userData.verified ? "text-green-400" : "text-red-400"}>
              {userData.verified ? "Yes" : "No"}
            </span>
          </p>
        </div>

        <div className="mb-6">
  <h2 className="text-xl font-semibold mb-2">🔑 API Key</h2>
  <div className="flex items-center gap-4 flex-wrap">
    <code className="bg-black/50 p-2 rounded-lg text-sm break-all max-w-[75%]">
      {showApiKey
        ? userData.api_key
        : `••••••••••••••••••••••••${userData.api_key.slice(-4)}`}
    </code>

    <button
      className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition"
      onClick={generateApiKey}
      disabled={generatingKey}
    >
      {generatingKey ? "Generating..." : "Regenerate"}
    </button>

    <button
      onClick={() => setShowApiKey((prev) => !prev)}
      className="text-white bg-indigo-600 hover:bg-indigo-700 p-2 rounded-lg transition"
      title="Toggle Visibility"
    >
      {showApiKey ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>

    <button
      onClick={copyToClipboard}
      className="text-white bg-purple-600 hover:bg-purple-700 p-2 rounded-lg transition"
      title="Copy to Clipboard"
    >
      <ClipboardCopy size={20} />
      {copied && <span className="ml-1 text-xs">Copied!</span>}
    </button>
  </div>
</div>

        <div>
          <h2 className="text-xl font-semibold mb-4">📦 Order History</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {userData.orders?.map((order) => (
              <div
                key={order.order_id}
                className="bg-white/10 p-4 rounded-xl border border-white/20 shadow-sm"
              >
                <p><strong>Order ID:</strong> <span className="text-purple-300">{order.order_id}</span></p>
                <p><strong>Quantity:</strong> {order.quantity}</p>
                <p><strong>Status:</strong> <span className="text-green-400">{order.status}</span></p>
                <p className="text-sm text-gray-300"><strong>Session:</strong> {order.session_id}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserDashboard;
