export class BlueMSXUtils {

  static commandLineArguments: any[] = [];

  static getCommandLineArgumentsStructure(): any[] {
    if (this.commandLineArguments.length === 0) {
      const machines = [
        { value: 'MSX' },
        { value: 'MSX - C-BIOS' },
        { value: 'MSX - Japanese' },
        { value: 'MSX - Arabic' },
        { value: 'MSX2' },
        { value: 'MSX2 - C-BIOS' },
        { value: 'MSX2 - Japanese' },
        { value: 'MSX2 - Arabic' },
        { value: 'MSX2+' },
        { value: 'MSX2+ - C-BIOS' },
        { value: 'MSXturboR' },
        { value: 'COL - ColecoVision' },
        { value: 'COL - ColecoVision w Super Game Module' },
        { value: 'SVI - Spectravideo SVI-318' },
        { value: 'SVI - Spectravideo SVI-328' },
        { value: 'SEGA - SG-1000' }
      ];
      const romTypes = [
        { value: 'ASCII8' },
        { value: 'ASCII8SRAM8' },
        { value: 'ASCII16' },
        { value: 'ASCII16-X', version: '>= 3.0.1' },
        { value: 'ASCII16SRAM2' },
        { value: 'Konami' },
        { value: 'KonamiSCC' },
        { value: 'GenericKonami' },
        { value: 'Yamanooto', version: '>= 3.0.1' },
        { value: 'MSXDOS2' },
        { value: 'scc', version: '< 3.1.0' },
        { value: 'scc+', version: '< 3.1.0' },
        { value: 'Coleco' },
        { value: 'SG1000' }
      ];
      const extraRams = [
        { value: '16' },
        { value: '32' },
        { value: '48' },
        { value: '64' },
        { value: '512' },
        { value: '1024' },
        { value: '2048' },
        { value: '4096' }
      ];
      const specialCarts = [
        { value: 'scc', version: '>= 3.1.0' },
        { value: 'scc+', version: '>= 3.1.0' },
        { value: 'SunriseIDE', version: '>= 3.1.0' },
        { value: 'GFX9000', version: '>= 3.2.0' },
        { value: 'VIDEO9000', version: '>= 3.2.0' }
      ];

      this.commandLineArguments.push([{ value: 'ide1primary' }, []]);
      this.commandLineArguments.push([{ value: 'ide1secondary' }, []]);
      this.commandLineArguments.push([{ value: 'machine' }, machines]);
      this.commandLineArguments.push([{ value: 'romtype1' }, romTypes]);
      this.commandLineArguments.push([{ value: 'romtype2' }, romTypes]);
      this.commandLineArguments.push([{ value: 'scc', version: '>= 3.1.0' }, []]);
      this.commandLineArguments.push([{ value: 'sccplus', version: '>= 3.1.0' }, []]);
      this.commandLineArguments.push([{ value: 'special1', version: '>= 3.1.0' }, specialCarts]);
      this.commandLineArguments.push([{ value: 'special2', version: '>= 3.1.0' }, specialCarts]);
      this.commandLineArguments.push([{ value: 'fmpac', version: '>= 3.1.0' }, []]);
      this.commandLineArguments.push([{ value: 'pac', version: '>= 3.1.0' }, []]);
      this.commandLineArguments.push([{ value: 'extram', version: '>= 3.1.0' }, extraRams]);
    }
    return this.commandLineArguments;
  }
}
