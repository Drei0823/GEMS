import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Check } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { CharacterDisplay } from '@/components/CharacterDisplay';
import { AvatarType, EquippedItems } from '@/types/game';
import { AccessorySet, MALE_ACCESSORY_SETS, FEMALE_ACCESSORY_SETS } from '@/lib/accessorySets';
import { MALE_SHOP_ITEMS, FEMALE_SHOP_ITEMS } from '@/lib/shopItems';

interface ShopProps {
  gems: number;
  avatar: AvatarType;
  ownedItems: string[];
  equippedItems: EquippedItems;
  onBack: () => void;
  onPurchase: (itemId: string, cost: number) => boolean;
  onEquipItem: (itemId: string, slot: 'hat' | 'cloak' | 'weapon' | 'accessory' | 'robe') => void;
  onUnequipItem: (slot: 'hat' | 'cloak' | 'weapon' | 'accessory' | 'robe') => void;
  onEquipSet: (items: EquippedItems) => void;
}

export const Shop = ({
  gems,
  avatar,
  ownedItems,
  equippedItems,
  onBack,
  onPurchase,
  onEquipItem,
  onUnequipItem,
  onEquipSet,
}: ShopProps) => {
  // Get gender-specific accessory sets
  const accessorySets = avatar === 'male' ? MALE_ACCESSORY_SETS : FEMALE_ACCESSORY_SETS;
  const allItems = avatar === 'male' ? MALE_SHOP_ITEMS : FEMALE_SHOP_ITEMS;

  const handleFullAccessories = (set: AccessorySet) => {
    // Check if set is already owned (check by set ID)
    const setOwned = ownedItems.includes(set.id);

    if (!setOwned) {
      // Purchase the set
      if (gems < set.cost) {
        toast.error(`Not enough gems! Need ${set.cost} gems to purchase ${set.name}.`);
        return;
      }

      // Purchase the set ID and add all items
      const success = onPurchase(set.id, set.cost);
      if (!success) {
        return;
      }

      // Add all items from the set to ownedItems (without charging)
      const setItemIds = Object.values(set.items);
      setItemIds.forEach((itemId) => {
        if (!ownedItems.includes(itemId)) {
          // Add to ownedItems without charging (using 0 cost)
          onPurchase(itemId, 0);
        }
      });

      toast.success(`${set.name} purchased and equipped!`);
      // Equip the full set
      setTimeout(() => {
        onEquipSet(set.items);
      }, 500);
    } else {
      // Set already owned, just equip it
      onEquipSet(set.items);
      toast.success(`${set.name} equipped!`);
    }
  };

  const isSetEquipped = (set: AccessorySet): boolean => {
    return (
      equippedItems.hat === set.items.hat &&
      equippedItems.cloak === set.items.cloak &&
      equippedItems.weapon === set.items.weapon &&
      equippedItems.accessory === set.items.accessory &&
      equippedItems.robe === set.items.robe
    );
  };

  const getSetOwnershipStatus = (set: AccessorySet) => {
    const setOwned = ownedItems.includes(set.id);
    return {
      setOwned,
      totalCost: set.cost,
    };
  };

  return (
    <div className="min-h-screen bg-gradient-dungeon p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button onClick={onBack} variant="outline" className="border-accent/30">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-2 bg-secondary/50 backdrop-blur px-4 py-2 rounded-full border border-accent/30">
            <img src="/gem.png" alt="Gem" className="w-6 h-6 object-contain animate-glow" />
            <span className="text-xl font-bold text-gem-glow">{gems}</span>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 animate-float">
            {avatar === 'male' ? "Male Adventurer's Shop" : "Female Adventurer's Shop"}
          </h1>
          <p className="text-muted-foreground">Choose a full accessory set to customize your avatar</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Character Preview */}
          <Card className="p-6 bg-card/80 backdrop-blur border-2 border-accent/30">
            <h2 className="text-2xl font-bold text-center mb-6">Character Preview</h2>
            <motion.div
              key={JSON.stringify(equippedItems)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <CharacterDisplay avatar={avatar} equippedItems={equippedItems} size="large" />
            </motion.div>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-4">Currently Equipped:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {Object.entries(equippedItems).map(([slot, itemId]) => {
                  if (!itemId) return null;
                  const item = allItems.find((i) => i.id === itemId);
                  if (!item) return null;
                  return (
                    <div
                      key={slot}
                      className="flex items-center gap-2 bg-accent/20 px-3 py-1 rounded-full border border-accent/30"
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs font-medium">{item.name}</span>
                    </div>
                  );
                })}
                {Object.keys(equippedItems).filter((key) => equippedItems[key as keyof EquippedItems]).length === 0 && (
                  <p className="text-xs text-muted-foreground italic">No items equipped</p>
                )}
              </div>
            </div>
          </Card>

          {/* Full Accessory Sets */}
          <div>
            <div className="space-y-4">
              {accessorySets.map((set) => {
                const status = getSetOwnershipStatus(set);
                const isEquipped = isSetEquipped(set);
                const canAfford = gems >= status.totalCost;

                return (
                  <motion.div
                    key={set.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                      className={`p-6 bg-card/50 backdrop-blur border-2 transition-all ${
                        isEquipped
                          ? 'border-green-400/50 shadow-glow bg-green-500/10'
                          : status.setOwned
                          ? 'border-blue-400/50 bg-blue-500/10'
                          : 'border-accent/30 hover:border-accent'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        {set.shopImage ? (
                          <img
                            src={set.shopImage}
                            alt={set.name}
                            className="w-24 h-32 object-contain"
                          />
                        ) : (
                          <div className="text-6xl">{set.icon}</div>
                        )}
                        <div className="flex items-center gap-1 text-gem">
                          <img src="/gem.png" alt="Gem" className="w-5 h-5 object-contain" />
                          <span className="font-bold text-lg">{set.cost}</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{set.name}</h3>
                      <p className="text-muted-foreground mb-4">{set.description}</p>

                      <Button
                        onClick={() => handleFullAccessories(set)}
                        className={`w-full ${
                          isEquipped
                            ? 'bg-green-600 hover:bg-green-700'
                            : status.setOwned
                            ? 'bg-blue-600 hover:bg-blue-700'
                            : 'bg-gradient-primary hover:shadow-glow'
                        } text-lg py-6 h-auto`}
                        disabled={!status.setOwned && !canAfford}
                        size="lg"
                      >
                        {isEquipped ? (
                          <>
                            <Check className="w-5 h-5 mr-2" />
                            Equipped
                          </>
                        ) : status.setOwned ? (
                          'Equip Full Accessories'
                        ) : (
                          `Purchase & Equip Full Set (${set.cost} gems)`
                        )}
                      </Button>
                      {status.setOwned && !isEquipped && (
                        <p className="text-xs text-blue-400 mt-2 text-center">✓ Set owned</p>
                      )}
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

