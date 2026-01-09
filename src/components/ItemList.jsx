import ItemCard from "./ItemCard"

export default function ItemList({ items, searchTerm, filterStatus }) {
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || item.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems.length > 0 ? (
        filteredItems.map((item) => <ItemCard key={item.id} item={item} />)
      ) : (
        <div className="col-span-full text-center py-12">
          <p className="text-gray-500 text-lg">No items found matching your search</p>
        </div>
      )}
    </div>
  )
}
