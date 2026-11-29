export class OpenMSXUtils {

  static commandLineArguments: any[] = [];

  static getCommandLineArgumentsStructure(): any[] {
    if (this.commandLineArguments.length === 0) {
      const romTypes = [
        { value: 'ASCII8' },
        { value: 'ASCII16' },
        { value: 'ASCII16-X', version: '>= 21' },
        { value: 'Konami' },
        { value: 'KonamiSCC' },
        { value: 'KonamiUltimateCollection' },
        { value: 'Normal' },
        { value: 'page2' },
        { value: 'page12' },
        { value: 'page23' },
        { value: 'yamanooto', version: '>= 21' }
      ];
      const extensions = [
        { value: '2nd_PSG', version: '>= 18' },
        { value: 'audio' },
        { value: 'fmpac' },
        { value: 'gfx9000' },
        { value: 'ide' },
        { value: 'mbstereo' },
        { value: 'MegaFlashROM_SCC+_SD' },
        { value: 'moonsound' },
        { value: 'ram4mb' },
        { value: 'scc' },
        { value: 'scc+' }
      ];

      this.commandLineArguments.push([{ value: 'carta' }, []]);
      this.commandLineArguments.push([{ value: 'cartb' }, []]);
      this.commandLineArguments.push([{ value: 'command' }, []]);
      this.commandLineArguments.push([{ value: 'diska' }, []]);
      this.commandLineArguments.push([{ value: 'diskb' }, []]);
      this.commandLineArguments.push([{ value: 'ext' }, extensions]);
      this.commandLineArguments.push([{ value: 'ips' }, []]);
      this.commandLineArguments.push([{ value: 'romtype' }, romTypes]);
      this.commandLineArguments.push([{ value: 'replay' }, []]);
      this.commandLineArguments.push([{ value: 'script' }, []]);
    }
    return this.commandLineArguments;
  }
}
