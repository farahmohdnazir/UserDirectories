import { useState, useEffect } from 'react'
import './App.css'

export default function UserDataApp() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchUsername, setSearchUsername] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');

  const newArrayCity = Array.from(new Set(userData.map(a => a.address.city)))
  .sort((a, b) => {
    return a.toLowerCase().localeCompare(b.toLowerCase());
  });

  const newArrayCompany = Array.from(new Set(userData.map(a=> a.company.name)))
  .sort((a, b) => {
    return a.toLowerCase().localeCompare(b.toLowerCase());
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setUserData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [])

  function handleSearchUsername(e) {
    const searchTerm = e.target.value;
    setSearchUsername(searchTerm);
  }

  function handleFilterCity(e) {
    const filterCity = e.target.value;
    setSelectedCity(filterCity);
  }

  function handleFilterCompany(e) {
    const filterCompany = e.target.value;
    setSelectedCompany(filterCompany);
  }

  const filterConditions = (user) => {
    return (
      (searchUsername === "" || user.username.toLowerCase().includes(searchUsername.toLowerCase())) &&
      (selectedCity === "All" || user.address.city === selectedCity) &&
      (selectedCompany === "All" || user.company.name === selectedCompany)
    )
  }

  const filteredUser = userData.filter(filterConditions);

  function handleFilterUsersReset() {
    setSearchUsername('');
    setSelectedCity('All');
    setSelectedCompany('All');
    setFilteredUserData(userData);
  }

  return (
    <>
      <UserData
      searchUsername={searchUsername}
      handleSearchUsername={handleSearchUsername}
      selectedCity={selectedCity}
      handleFilterCity={handleFilterCity}
      sortedCity={newArrayCity}
      sortedCompany={newArrayCompany}
      selectedCompany={selectedCompany}
      handleFilterCompany={handleFilterCompany}
      handleFilterUsersReset={handleFilterUsersReset}
      filteredUserData={filteredUser}
      loading={loading}
      error={error}
      userData={userData}
       />
    </>
  )
}

function UserData({ searchUsername, handleSearchUsername, selectedCity, handleFilterCity, sortedCity, sortedCompany, selectedCompany, handleFilterCompany, handleFilterUsersReset, filteredUserData, loading, error, userData }) {
  return (
    <>
      <div className='p-10'>
        <p className='text-4xl font-bold mb-7'><span className='mr-5'><i className="fa-solid fa-address-book"></i></span>User Directories</p>
        
        {/* Filter */}
        <div className='mb-15'>
          <div className='sm:block md:hidden lg:hidden sm:mb-5 mb-2'>
            <p className='mb-1'>Username : </p>
            <input
              className='w-full p-2 mr-2 rounded-sm border-2 border-solid border-gray-200'
              type='text'
              placeholder='🔍︎   Search.....'
              value={searchUsername}
              onChange={handleSearchUsername}
            />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2 mb-5'>
            <div className='hidden sm:hidden md:block lg:block'>
              <p className='mb-1'>Username : </p>
              <input
                className='w-full p-2 mr-2 rounded-sm border-2 border-solid border-gray-200'
                type='text'
                placeholder='🔍︎   Search.....'
                value={searchUsername}
                onChange={handleSearchUsername}
              />
            </div>
            <div>
              <p className='mb-1'>City : </p>
              <select
                className='w-full p-2 mr-2 rounded-sm border-2 border-solid border-gray-200'
                value={selectedCity}
                onChange={handleFilterCity}>
                <option value="All">All</option>
                {sortedCity.map((data) => (
                  <option key={data.id} value={data}>
                    {data}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <p className='mb-1'>Company : </p>
              <select
                className='w-full p-2 mr-2 rounded-sm border-2 border-solid border-gray-200'
                value={selectedCompany}
                onChange={handleFilterCompany}>
                <option value="All">All</option>
                {sortedCompany.map((data) => (
                  <option key={data.id} value={data}>
                    {data}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className='mb-5 text-center'>
            <button className='w-24 p-2 mr-2 bg-red-600 text-white font-semibold rounded-md' onClick={handleFilterUsersReset}>Reset</button>
          </div>
        </div>

        {/* Loading */}
        {loading === true && (
          <div className='p-15 text-center'>
            <div role="status" className='inline-flex mb-5'>
              <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-gray-600" viewBox="0 0 100 101" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
            <p className='text-3xl'>Loading.....</p>
          </div>
        )}

        {/* Error */}
        {!loading && error !== null && (
          <div className='p-15 text-center'>
            <p className='mb-10 text-2xl text-red-700'><i className="fa-solid fa-triangle-exclamation fa-2xl"></i></p>
            <p className='mb-5 text-3xl'>Failed to load users</p>
          </div>
        )}

        {/* No Data */}
        {!loading && error === null && userData.length === 0 && (
          <div className='p-15 text-center'>
            <p className='mb-10 text-2xl text-gray-500'><i className="fa-solid fa-ban fa-2xl"></i></p>
            <p className='text-3xl'>No user data found</p>
          </div>
        )}

        {/* No Result Found */}
        {!loading && error === null && userData.length > 0 && filteredUserData.length === 0 && (
          <div className='p-15 text-center'>
            <p className='mb-10 text-2xl text-gray-500'><i className="fa-solid fa-ban fa-2xl"></i></p>
            <p className='text-3xl'>No result found</p>
          </div>
        )}

        {/* User List */}
        {!loading && error === null && filteredUserData.length > 0 && (
          <div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2'>
              {filteredUserData.map((data) => (
                <div className='p-5 mb-5 rounded-md shadow-lg border-2 border-solid border-gray-300' key={data.id}>
                  <p className='font-semibold text-xl mb-2'>{data.name}</p>

                  <div>
                    <div className='inline-block align-middle mr-3'>
                      <span className='text-gray-300'><i className="fa-solid fa-at"></i></span>
                    </div>
                    <div className='inline-block align-middle'>
                      <p>{data.username}</p>
                    </div>
                  </div>

                  <div>
                    <div className='inline-block align-middle mr-3'>
                      <span className='text-gray-300'><i className="fa-solid fa-envelope"></i></span>
                    </div>
                    <div className='inline-block align-middle'>
                      <p>{data.email}</p>
                    </div>
                  </div>

                  <div>
                    <div className='inline-block align-middle mr-3'>
                      <span className='text-gray-300'><i className="fa-solid fa-location-dot"></i></span>
                    </div>
                    <div className='inline-block align-middle'>
                      <p>{data.address.city}</p>
                    </div>
                  </div>

                  <div>
                    <div className='inline-block align-middle mr-3'>
                      <span className='text-gray-300'><i className="fa-solid fa-briefcase"></i></span>
                    </div>
                    <div className='inline-block align-middle'>
                      <p>{data.company.name}</p>
                    </div>
                  </div>

                  <div>
                    <div className='inline-block align-middle mr-3'>
                      <span className='text-gray-300'><i className="fa-solid fa-phone"></i></span>
                    </div>
                    <div className='inline-block align-middle'>
                      <p>{data.phone}</p>
                    </div>
                  </div>

                  <div>
                    <div className='inline-block align-middle mr-3'>
                      <span className='text-gray-300'><i className="fa-solid fa-globe"></i></span>
                    </div>
                    <div className='inline-block align-middle'>
                      <p>{data.website}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}