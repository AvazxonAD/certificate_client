import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, User, Calendar, MapPin, FileText, DollarSign, CreditCard, Banknote, Calculator, X, Eye } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui'
import { API_ENDPOINTS } from '@/constants'

export function StaffSearchPage() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    pinpp: '',
    birth_date: ''
  })
  const [searchResult, setSearchResult] = useState(null)
  const [salaryData, setSalaryData] = useState(null)
  const [creditData, setCreditData] = useState(null)
  const [qrCodeData, setQrCodeData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [calculatingReport, setCalculatingReport] = useState(false)
  const [showQrModal, setShowQrModal] = useState(false)
  const [showCreditModal, setShowCreditModal] = useState(false)
  const [showImageModal, setShowImageModal] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'birth_date') {
      // Faqat raqamlar va . ni qabul qil
      const numericValue = value.replace(/[^\d]/g, '') // Faqat raqamlar
      
      let formattedValue = ''
      if (numericValue.length >= 1) {
        formattedValue = numericValue.slice(0, 2)
        if (numericValue.length >= 3) {
          formattedValue += '.' + numericValue.slice(2, 4)
          if (numericValue.length >= 5) {
            formattedValue += '.' + numericValue.slice(4, 8)
          }
        }
      }
      
      setFormData(prev => ({
        ...prev,
        [name]: formattedValue
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  // Kun.oy.yil ni yil-oy-kun ga o'girish
  const convertDateToBackendFormat = (dateString) => {
    if (!dateString || dateString.length !== 10) return ''
    const [day, month, year] = dateString.split('.')
    if (day && month && year && year.length === 4) {
      return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    }
    return ''
  }

  const handleSearch = async () => {
    if (!formData.pinpp || !formData.birth_date) {
      setError('PINPP va tug\'ilgan kunni kiriting')
      return
    }

    const backendDate = convertDateToBackendFormat(formData.birth_date)
    if (!backendDate) {
      setError('Tug\'ilgan kunni to\'g\'ri formatda kiriting (kun.oy.yil)')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const requestData = {
        pinpp: formData.pinpp,
        birth_date: backendDate
      }
      
      // Parallel API calls
      const [staffResponse, salaryResponse, creditResponse] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_BASE_URL}${API_ENDPOINTS.STAFF.BY_PNFL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData)
        }),
        fetch(`${import.meta.env.VITE_API_BASE_URL}${API_ENDPOINTS.SALARY.BY_PNFL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData)
        }),
        fetch(`${import.meta.env.VITE_API_BASE_URL}${API_ENDPOINTS.CREDIT.HISTORY_BY_PNFL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData)
        })
      ])

      const [staffData, salaryDataResult, creditDataResult] = await Promise.all([
        staffResponse.json(),
        salaryResponse.json(),
        creditResponse.json()
      ])
      
      if (staffData.success) {
        setSearchResult(staffData.data[0])
        setSalaryData(salaryDataResult.success ? salaryDataResult.data : null)
        setCreditData(creditDataResult.success ? creditDataResult.data : null)
      } else {
        setError(staffData.message || 'Ma\'lumot topilmadi')
        setSearchResult(null)
        setSalaryData(null)
        setCreditData(null)
      }
    } catch (err) {
      setError('Xatolik yuz berdi. Qaytadan urinib ko\'ring.')
      setSearchResult(null)
      setSalaryData(null)
      setCreditData(null)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    // Backend dan kelgan format: "2004-05-19"
    const [year, month, day] = dateString.split('-')
    if (day && month && year) {
      return `${day}.${month}.${year}`
    }
    return dateString
  }

  const formatCurrency = (amount) => {
    if (!amount) return '0'
    return new Intl.NumberFormat('uz-UZ').format(amount)
  }

  const handleCalculateReport = async () => {
    if (!formData.pinpp || !formData.birth_date) {
      setError('Avval PINPP va tug\'ilgan kunni kiritib qidiring')
      return
    }

    const backendDate = convertDateToBackendFormat(formData.birth_date)
    if (!backendDate) {
      setError('Tug\'ilgan kunni to\'g\'ri formatda kiriting')
      return
    }

    setCalculatingReport(true)
    setError('')
    
    try {
      const requestData = {
        pinpp: formData.pinpp,
        birth_date: backendDate
      }
      
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${API_ENDPOINTS.CREDIT.FORMULA}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData)
      })

      const data = await response.json()
      
      if (data.success && data.data?.success && data.data?.qrcode) {
        setQrCodeData(data.data.qrcode)
        setShowQrModal(true)
      } else if (data.success && data.data?.success === false) {
        // Credit denied - show modal with rejection message
        setQrCodeData({ 
          success: false, 
          qrCode: null,
          message: 'Sizning kredit tarixi yoki moliyaviy holatiga ko\'ra kredit berish mumkin emas.'
        })
        setShowQrModal(true)
      } else {
        setError(data.message || 'Hisobot yaratishda xatolik yuz berdi')
      }
    } catch (err) {
      setError('Hisobot yaratishda xatolik yuz berdi')
    } finally {
      setCalculatingReport(false)
    }
  }

  const handleCloseQrModal = () => {
    setShowQrModal(false)
    // Reset all data
    setSearchResult(null)
    setSalaryData(null)
    setCreditData(null)
    setQrCodeData(null)
    setFormData({
      pinpp: '',
      birth_date: ''
    })
    setError('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Xodim Ma'lumotlarini Qidirish</h1>
          <p className="mt-2 text-gray-600">PINPP va tug'ilgan kun bo'yicha xodim ma'lumotlarini qidiring</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PINPP
              </label>
              <input
                type="text"
                name="pinpp"
                value={formData.pinpp}
                onChange={handleInputChange}
                placeholder="PINPP kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                maxLength={14}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tug'ilgan kun (kun.oy.yil)
              </label>
              <input
                type="text"
                name="birth_date"
                value={formData.birth_date}
                onChange={handleInputChange}
                placeholder="19.05.2004"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                maxLength={10}
              />
            </div>
            
            <div className="flex items-end space-x-2">
              <Button
                onClick={handleSearch}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Qidirmoqda...
                  </div>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Qidirish
                  </>
                )}
              </Button>
              
              {searchResult && (
                <Button
                  onClick={handleCalculateReport}
                  disabled={calculatingReport}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  {calculatingReport ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Hisoblanmoqda...
                    </div>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Hisoblash
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}
        </div>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Ma'lumotlar yuklanmoqda...</p>
            </div>
          </div>
        )}

        {!loading && searchResult && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Shaxsiy Ma'lumotlar Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-fit">
              <div className="bg-blue-600 px-4 py-3">
                <h2 className="text-lg font-semibold text-white flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Shaxsiy Ma'lumotlar
                </h2>
              </div>
              
              <div className="p-4 h-[480px] flex flex-col">
                <div className="flex-1 flex flex-col justify-center">
                  {/* Photo */}
                  <div className="flex justify-center mb-4">
                    {searchResult.photo ? (
                      <img
                        src={`data:image/jpeg;base64,${searchResult.photo}`}
                        alt="Xodim rasmi"
                        className="w-32 h-36 object-cover rounded-lg border-2 border-gray-300 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setShowImageModal(true)}
                      />
                    ) : (
                      <div className="w-32 h-36 bg-gray-100 rounded-lg border-2 border-gray-300 flex items-center justify-center">
                        <User className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                  </div>

                  {/* Personal Information */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-500">F.I.O.</p>
                      <p className="font-medium text-sm text-gray-900">
                        {searchResult.surnamelat} {searchResult.namelat} {searchResult.patronymlat}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Tug'ilgan kun</p>
                      <p className="font-medium text-sm text-gray-900">{formatDate(searchResult.birth_date)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">PINPP</p>
                      <p className="font-medium text-sm text-gray-900">{searchResult.current_pinpp}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Jins</p>
                      <p className="font-medium text-sm text-gray-900">{searchResult.sex === 1 ? 'Erkak' : 'Ayol'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Tug'ilgan joy</p>
                      <p className="font-medium text-sm text-gray-900">{searchResult.birthplace}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Fuqarolik</p>
                      <p className="font-medium text-sm text-gray-900">{searchResult.citizenship}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ish Haqi Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-fit">
              <div className="bg-green-600 px-4 py-3">
                <h2 className="text-lg font-semibold text-white flex items-center">
                  <Banknote className="h-5 w-5 mr-2" />
                  Ish Haqi
                </h2>
              </div>
              
              <div className="p-4 h-[480px] flex flex-col">
                {salaryData?.income ? (
                  <div className="flex-1 flex flex-col justify-center">
                    {/* Large Salary Image */}
                    <div className="flex justify-center mb-4">
                      <img 
                        src="/icon/salary.jpg" 
                        alt="Salary Icon" 
                        className="w-40 h-40 rounded-full object-cover border-2 border-green-200"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-500">Oy</p>
                        <p className="font-medium text-sm text-gray-900">{salaryData.income.month}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Asosiy maosh</p>
                        <p className="font-medium text-sm text-gray-900">{formatCurrency(salaryData.income.salary)} {salaryData.income.currency}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Bonus</p>
                        <p className="font-medium text-sm text-gray-900">{formatCurrency(salaryData.income.bonus)} {salaryData.income.currency}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Qo'shimcha</p>
                        <p className="font-medium text-sm text-gray-900">{formatCurrency(salaryData.income.extra)} {salaryData.income.currency}</p>
                      </div>
                      <div className="border-t pt-2 mt-3">
                        <p className="text-xs text-gray-500">Jami</p>
                        <p className="font-bold text-lg text-green-600">{formatCurrency(salaryData.income.total)} {salaryData.income.currency}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center flex-1 flex flex-col justify-center">
                    <img 
                      src="/icon/salary.jpg" 
                      alt="Salary Icon" 
                      className="w-40 h-40 rounded-full object-cover border-2 border-gray-200 mx-auto mb-4 opacity-50"
                    />
                    <p className="text-gray-500">Ish haqi ma'lumotlari topilmadi</p>
                  </div>
                )}
              </div>
            </div>

            {/* Kredit Tarixi Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-fit">
              <div className="bg-red-600 px-4 py-3">
                <h2 className="text-lg font-semibold text-white flex items-center justify-between">
                  <div className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Kredit Tarixi
                  </div>
                  {creditData?.kreditTarixi?.length > 0 && (
                    <button
                      onClick={() => setShowCreditModal(true)}
                      className="text-white hover:text-gray-200 transition-colors"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                  )}
                </h2>
              </div>
              
              <div className="p-4 h-[480px] flex flex-col">
                {creditData?.kreditTarixi?.length > 0 ? (
                  <div className="space-y-3 overflow-y-auto flex-1">
                    {creditData.kreditTarixi.map((kredit, index) => (
                      <div key={kredit.kreditId} className="border border-gray-200 rounded-md p-3">
                        <div className="space-y-2">
                          <div>
                            <p className="text-xs text-gray-500">Tashkilot</p>
                            <p className="font-medium text-sm text-gray-900">{kredit.tashkilot}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Maqsad</p>
                            <p className="font-medium text-sm text-gray-900">{kredit.maqsad}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <p className="text-xs text-gray-500">Summa</p>
                              <p className="font-medium text-sm text-gray-900">{formatCurrency(kredit.summa)} {kredit.valyuta}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Qolgan qarz</p>
                              <p className="font-medium text-sm text-gray-900">{formatCurrency(kredit.qolganQarz)} {kredit.valyuta}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <p className="text-xs text-gray-500">Olingan sana</p>
                              <p className="font-medium text-sm text-gray-900">{formatDate(kredit.olinganSana)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Holat</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                kredit.status === 'Aktiv' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                              }`}>
                                {kredit.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 flex-1 flex flex-col justify-center">
                    <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">Kredit tarixi topilmadi</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* QR Code Modal */}
      {showQrModal && qrCodeData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Kredit Hisoboti
              </h3>
              <Button
                onClick={handleCloseQrModal}
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="p-6 text-center">
              {qrCodeData.qrCode && (
                <div className="mb-4">
                  <img
                    src={qrCodeData.qrCode}
                    alt="QR Code"
                    className="mx-auto w-64 h-64 border border-gray-200 rounded-lg"
                  />
                </div>
              )}
              
              <div className="space-y-4">
                <div className={`p-4 rounded-lg border ${
                  qrCodeData.success 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <div className="flex items-center justify-center mb-3">
                    {qrCodeData.success ? (
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      </div>
                    )}
                  </div>
                  
                  <h4 className={`text-lg font-semibold text-center mb-2 ${
                    qrCodeData.success ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {qrCodeData.success ? 'Kredit Olish Mumkin!' : 'Kredit Olish Mumkin Emas!'}
                  </h4>
                  
                  <p className={`text-center ${
                    qrCodeData.success ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {qrCodeData.success 
                      ? 'Siz uchun kredit olish uchun ma\'lumotnoma muvaffaqiyatli yaratildi. Quyidagi QR kodni bank xodimiga ko\'rsating.'
                      : 'Afsuski, sizning kredit tarixi yoki moliyaviy holatiga ko\'ra kredit berish mumkin emas.'
                    }
                  </p>
                </div>
                
                {qrCodeData.fileUrl && qrCodeData.success && (
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-2">PDF hisobotni yuklab olish</p>
                    <a
                      href={qrCodeData.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Yuklab olish
                    </a>
                  </div>
                )}
              </div>
              
              <div className="mt-6">
                <Button
                  onClick={handleCloseQrModal}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  Yopish va Tozalash
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credit History Modal */}
      {showCreditModal && creditData?.kreditTarixi && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-xl font-semibold text-gray-900">
                Kredit Tarixi - Batafsil Ma'lumot
              </h3>
              <Button
                onClick={() => setShowCreditModal(false)}
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {creditData.kreditTarixi.map((kredit, index) => (
                  <div key={kredit.kreditId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-lg text-gray-900">
                        Kredit #{kredit.kreditId}
                      </h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        kredit.status === 'Aktiv' 
                          ? 'bg-green-100 text-green-800' 
                          : kredit.status === 'Yopilgan'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {kredit.status}
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Tashkilot</p>
                        <p className="font-medium text-gray-900">{kredit.tashkilot}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-500">Maqsad</p>
                        <p className="font-medium text-gray-900">{kredit.maqsad}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-gray-500">Kredit summasi</p>
                          <p className="font-medium text-gray-900">{formatCurrency(kredit.summa)} {kredit.valyuta}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Qolgan qarz</p>
                          <p className={`font-medium ${kredit.qolganQarz > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {formatCurrency(kredit.qolganQarz)} {kredit.valyuta}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-gray-500">Olingan sana</p>
                          <p className="font-medium text-gray-900">{formatDate(kredit.olinganSana)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Tugash sanasi</p>
                          <p className="font-medium text-gray-900">{formatDate(kredit.tugashSana)}</p>
                        </div>
                      </div>
                      
                      {kredit.tolovlar && kredit.tolovlar.length > 0 && (
                        <div className="mt-4">
                          <p className="text-sm text-gray-500 mb-2">So'nggi to'lovlar</p>
                          <div className="space-y-2 max-h-32 overflow-y-auto">
                            {kredit.tolovlar.slice(-3).map((tolov, tolovIndex) => (
                              <div key={tolovIndex} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                                <span className="text-sm text-gray-600">{formatDate(tolov.sana)}</span>
                                <span className="text-sm font-medium text-green-600">
                                  {formatCurrency(tolov.miqdor)} {kredit.valyuta}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {showImageModal && searchResult?.photo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={() => setShowImageModal(false)}>
          <div className="relative max-w-2xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <Button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-2 -right-2 z-10 bg-red-600 text-white hover:bg-red-700 rounded-full p-2 w-8 h-8"
              size="sm"
            >
              <X className="h-4 w-4" />
            </Button>
            <img
              src={`data:image/jpeg;base64,${searchResult.photo}`}
              alt="Xodim rasmi - Katta"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  )
}