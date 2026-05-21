import React, { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import StartChat from "../components/StartChat";

function Home({
  loggedInUser,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  filteredSchemes,
  savedSchemeIds,
  onToggleSave,
  onCheckDetail,
}) {

  // ===================== STATES =====================
  const [activeExploreCategory, setActiveExploreCategory] = useState(null);

  const [govtSubSection, setGovtSubSection] =
    useState("schemes");

  const [portalSearchQuery, setPortalSearchQuery] =
    useState("");

  const [isListening, setIsListening] =
    useState(false);

  const [selectedResource, setSelectedResource] =
    useState(null);

  // API DATA STATES
  const [offices, setOffices] = useState([]);

  const [schemes, setSchemes] = useState([]);

  const [departments, setDepartments] =
    useState([]);

  const API_URL =
    import.meta.env.VITE_API_URL;

  // ===================== FETCH DATA =====================

  useEffect(() => {
    const fetchData = async () => {
      try {

        // OFFICES
        const officesRes = await fetch(
          `${API_URL}/offices`
        );

        const officesData =
          await officesRes.json();

        setOffices(officesData?.data || []);

        // SCHEMES
        const schemesRes = await fetch(
          `${API_URL}/schemes`
        );

        const schemesData =
          await schemesRes.json();

        setSchemes(schemesData?.data || []);

        // DEPARTMENTS
        const departmentsRes = await fetch(
          `${API_URL}/departments`
        );

        const departmentsData =
          await departmentsRes.json();

        setDepartments(
          departmentsData?.data || []
        );

        console.log(
          "Schemes:",
          schemesData?.data
        );

        console.log(
          "Offices:",
          officesData?.data
        );

      } catch (error) {
        console.error(
          "Error fetching data:",
          error
        );
      }
    };

    fetchData();
  }, []);

  // ===================== VOICE SEARCH =====================

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition not supported"
      );

      return;
    }

    try {
      const recognition =
        new SpeechRecognition();

      recognition.lang = "en-US";

      recognition.interimResults = false;

      recognition.maxAlternatives = 1;

      setIsListening(true);

      recognition.start();

      recognition.onresult = (event) => {
        const speechToText =
          event.results[0][0].transcript;

        setPortalSearchQuery(speechToText);

        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

    } catch (error) {
      console.error(error);

      setIsListening(false);
    }
  };

  // ===================== FILTERS =====================

  const filteredOffices = offices.filter(
    (item) =>

      item["Office Name"]
        ?.toLowerCase()
        .includes(
          portalSearchQuery.toLowerCase()
        ) ||

      item["Department"]
        ?.toLowerCase()
        .includes(
          portalSearchQuery.toLowerCase()
        ) ||

      item["Address"]
        ?.toLowerCase()
        .includes(
          portalSearchQuery.toLowerCase()
        )
  );

  const filteredSchemesLocal =
    schemes.filter((scheme) =>

      scheme["Scheme Name"]
        ?.toLowerCase()
        .includes(
          portalSearchQuery.toLowerCase()
        ) ||

      scheme["Benefits of Scheme"]
        ?.toLowerCase()
        .includes(
          portalSearchQuery.toLowerCase()
        ) ||

      scheme["Assigned Category"]
        ?.toLowerCase()
        .includes(
          portalSearchQuery.toLowerCase()
        )
    );

  // ===================== NOT LOGGED IN =====================

  if (!loggedInUser) {
    return (
      <>
        <HeroSection
          loggedInUser={loggedInUser}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setSelectedCategory={
            setSelectedCategory
          }
        />

        <StartChat
          loggedInUser={loggedInUser}
        />
      </>
    );
  }

  // ===================== MAIN UI =====================

  return (
    <section className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">

        {/* SEARCH */}
        <div className="mb-8">
          <input
            type="text"
            value={portalSearchQuery}
            onChange={(e) =>
              setPortalSearchQuery(
                e.target.value
              )
            }
            placeholder="Search..."
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4 mb-8 flex-wrap">

          <button
            onClick={() => {
              setActiveExploreCategory(
                "govt"
              );

              setGovtSubSection(
                "schemes"
              );
            }}
            className="bg-orange-500 text-white px-5 py-3 rounded-xl"
          >
            Government Schemes
          </button>

          <button
            onClick={() => {
              setActiveExploreCategory(
                "govt"
              );

              setGovtSubSection(
                "offices"
              );
            }}
            className="bg-black text-white px-5 py-3 rounded-xl"
          >
            Government Offices
          </button>

        </div>

        {/* SCHEMES */}
        {activeExploreCategory === "govt" &&
          govtSubSection ===
            "schemes" && (
            <div>

              <h2 className="text-3xl font-bold mb-6">
                Government Schemes
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredSchemesLocal.map(
                  (scheme) => (
                    <div
                      key={scheme.id}
                      className="bg-white rounded-2xl p-5 shadow"
                    >

                      <h3 className="font-bold text-lg mb-2">
                        {
                          scheme[
                            "Scheme Name"
                          ]
                        }
                      </h3>

                      <p className="text-sm text-gray-600 mb-3">
                        {
                          scheme[
                            "Benefits of Scheme"
                          ]
                        }
                      </p>

                      <p className="text-xs font-semibold text-orange-500 mb-4">
                        {
                          scheme[
                            "Assigned Category"
                          ]
                        }
                      </p>

                      <button
                        onClick={() =>
                          onCheckDetail(
                            scheme
                          )
                        }
                        className="bg-orange-500 text-white px-4 py-2 rounded-xl"
                      >
                        View Details
                      </button>

                    </div>
                  )
                )}

              </div>

            </div>
          )}

        {/* OFFICES */}
        {activeExploreCategory === "govt" &&
          govtSubSection ===
            "offices" && (
            <div>

              <h2 className="text-3xl font-bold mb-6">
                Government Offices
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredOffices.map(
                  (office) => (
                    <div
                      key={office.id}
                      className="bg-white rounded-2xl p-5 shadow"
                    >

                      <h3 className="font-bold text-lg mb-2">
                        {
                          office[
                            "Office Name"
                          ]
                        }
                      </h3>

                      <p className="text-sm text-gray-600 mb-3">
                        {
                          office[
                            "Department"
                          ]
                        }
                      </p>

                      <p className="text-xs font-semibold text-orange-500 mb-2">
                        {
                          office[
                            "Address"
                          ]
                        }
                      </p>

                      <button
                        onClick={() =>
                          setSelectedResource(
                            office
                          )
                        }
                        className="bg-black text-white px-4 py-2 rounded-xl"
                      >
                        View Details
                      </button>

                    </div>
                  )
                )}

              </div>

            </div>
          )}

        {/* MODAL */}
        {selectedResource && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

            <div className="bg-white rounded-2xl p-6 max-w-lg w-full">

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-2xl font-bold">
                  {
                    selectedResource[
                      "Office Name"
                    ]
                  }
                </h2>

                <button
                  onClick={() =>
                    setSelectedResource(
                      null
                    )
                  }
                  className="text-red-500"
                >
                  ✕
                </button>

              </div>

              <p className="mb-4 text-gray-700">
                {
                  selectedResource[
                    "Department"
                  ]
                }
              </p>

              <p className="mb-2">
                <strong>
                  Address:
                </strong>{" "}
                {
                  selectedResource[
                    "Address"
                  ]
                }
              </p>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default Home;