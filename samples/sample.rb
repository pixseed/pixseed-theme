module PixSeed
  class Catalogue
    def initialize(stock)
      @stock = stock
    end

    def disponibles(minimum = 1)
      @stock.filter_map do |nom, quantite|
        "#{nom} : #{quantite}" if quantite >= minimum
      end
    end
  end
end

catalogue = PixSeed::Catalogue.new({ menthe: 12, basilic: 0 })
puts catalogue.disponibles
