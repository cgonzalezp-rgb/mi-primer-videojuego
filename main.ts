let mySprite = sprites.create(assets.image`miImagen`, SpriteKind.Player)
effects.starField.startScreenEffect()
controller.moveSprite(mySprite)
music.play(music.stringPlayable("C5 C5 B B E A B C ", 120), music.PlaybackMode.LoopingInBackground)
